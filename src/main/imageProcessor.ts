import sharp, { Metadata } from 'sharp';
import path from 'path';
import { promises as fs } from 'fs';
import { randomUUID } from 'crypto';
import { ProcessOptions, ProcessProgress, ProcessResult, validRenamePrefix } from '../shared/types';
import { outputDirectory, publishFile } from './outputFiles';

type Format = NonNullable<ProcessOptions['outputFormat']> | 'gif' | 'tiff';
type FileReason = NonNullable<ProcessResult['errors'][number]['reason']>;

const sourceFormats = new Map<string, Format>([
  ['.jpg', 'jpg'], ['.jpeg', 'jpg'], ['.png', 'png'], ['.webp', 'webp'],
  ['.avif', 'avif'], ['.gif', 'gif'], ['.tif', 'tiff'], ['.tiff', 'tiff'],
]);

// Keep file handles from leaking across drafts on Windows, where open images cannot be renamed.
sharp.cache({ files: 0 });

export const isImageName = (name: string) => sourceFormats.has(path.extname(name).toLowerCase());

class FileError extends Error {
  constructor(readonly reason: FileReason) {
    super(reason);
  }
}

function inputFormat(name: string, metadata: Metadata): Format {
  const expected = sourceFormats.get(path.extname(name).toLowerCase());
  const actual = metadata.format === 'jpeg' ? 'jpg'
    : metadata.format === 'heif' && metadata.compression === 'av1' ? 'avif' : metadata.format;
  if (expected && expected === actual) return expected;
  throw new FileError('unsupportedFormat');
}

function fileName(file: string, options: ProcessOptions, counter: number, format: Format) {
  const parts = path.parse(file);
  const ext = options.operation === 'compress' ? parts.ext : `.${format}`;
  const ordinal = String(counter).padStart(4, '0');
  switch (options.renamePattern) {
    case 'uuid': return `${randomUUID()}${ext}`;
    case 'prefix': return `${options.renamePrefix || 'image'}_${ordinal}${ext}`;
    case 'date': {
      const now = new Date();
      const date = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
      return `${date}_${ordinal}${ext}`;
    }
    default: return `${parts.name}${ext}`;
  }
}

export class ImageProcessor {
  async processImages(
    options: ProcessOptions,
    onProgress?: (progress: ProcessProgress) => void,
    signal?: AbortSignal,
  ): Promise<ProcessResult> {
    const startTime = Date.now();
    if (options.renamePattern === 'prefix' && !validRenamePrefix(options.renamePrefix ?? '')) {
      throw new Error('Invalid file name prefix');
    }

    const outputFolder = await fs.realpath(options.outputFolder);
    const converted = options.createSubfolders ? await outputDirectory(outputFolder, 'converted') : outputFolder;
    const skippedFolder = options.createSubfolders ? await outputDirectory(outputFolder, 'skipped') : undefined;
    const stagingFolder = await fs.mkdtemp(path.join(outputFolder, '.takwed-'));
    const stagedFile = path.join(stagingFolder, 'image');
    const result: ProcessResult = {
      success: false, cancelled: false, outputFolder, processed: [], skipped: [], errors: [],
      stats: {
        totalFiles: options.files.length, processedFiles: 0, skippedFiles: 0, errorFiles: 0,
        totalOriginalSize: 0, totalNewSize: 0, totalSaved: 0, skippedCopySize: 0, compressionRatio: 0, duration: 0,
      },
    };

    try {
      for (const [index, file] of options.files.entries()) {
        if (signal?.aborted) break;
        try {
          if (path.basename(file) !== file || !isImageName(file)) throw new FileError('unsupportedFormat');
          const inputPath = path.join(options.inputFolder, file);
          const original = await fs.lstat(inputPath);
          if (!original.isFile()) throw new FileError('unreadable');

          const metadata = await sharp(inputPath).metadata().catch(() => { throw new FileError('unreadable'); });
          const source = inputFormat(file, metadata);
          const target = options.operation === 'compress' ? source : (options.outputFormat ?? source);
          const sameFormat = options.operation === 'convert' && source === target && !options.removeExif && !options.resize;
          const outputName = fileName(file, options, index + 1, target);
          let skipReason: ProcessResult['skipped'][number]['reason'] | undefined;
          let newSize = original.size;

          if (sameFormat) {
            await sharp(inputPath, { animated: (metadata.pages ?? 1) > 1 }).stats()
              .catch(() => { throw new FileError('unreadable'); });
            if (options.renamePattern && options.renamePattern !== 'keep') {
              await fs.copyFile(inputPath, stagedFile);
            } else {
              skipReason = 'sameFormat';
            }
          } else {
            await this.encode(inputPath, stagedFile, options, source, target, metadata);
            newSize = (await fs.stat(stagedFile)).size;
            if (options.operation === 'compress' && newSize >= original.size && !options.removeExif && !options.resize) {
              if (options.renamePattern && options.renamePattern !== 'keep') {
                await fs.copyFile(inputPath, stagedFile);
                newSize = original.size;
              } else {
                skipReason = 'notSmaller';
              }
            }
          }

          if (signal?.aborted) break;
          if (skipReason) {
            let output: string | undefined;
            if (skippedFolder) {
              await fs.copyFile(inputPath, stagedFile);
              output = path.join('skipped', await publishFile(stagedFile, skippedFolder, outputName));
              result.stats.skippedCopySize += original.size;
            }
            result.skipped.push({ file, reason: skipReason, output });
          } else {
            const published = await publishFile(stagedFile, converted, outputName);
            const output = options.createSubfolders ? path.join('converted', published) : published;
            result.processed.push({ original: file, output, originalSize: original.size, newSize,
              compressionRatio: original.size > 0 ? (original.size - newSize) / original.size * 100 : 0 });
            result.stats.totalOriginalSize += original.size;
            result.stats.totalNewSize += newSize;
          }
        } catch (error) {
          const reason = error instanceof FileError ? error.reason : undefined;
          result.errors.push({ file, reason, error: error instanceof Error ? error.message : String(error) });
        } finally {
          // Publication uses a hard link on NTFS. Unlink before encoding the next image.
          await fs.unlink(stagedFile).catch((error: NodeJS.ErrnoException) => {
            if (error.code !== 'ENOENT') throw error;
          });
        }
        onProgress?.({ completed: index + 1, total: options.files.length, file });
      }
    } finally {
      await fs.rmdir(stagingFolder);
    }

    result.stats.processedFiles = result.processed.length;
    result.stats.skippedFiles = result.skipped.length;
    result.stats.errorFiles = result.errors.length;
    result.cancelled = !!signal?.aborted && result.processed.length + result.skipped.length + result.errors.length < options.files.length;
    result.success = !result.cancelled && result.errors.length === 0 && options.files.length > 0;
    result.stats.totalSaved = result.stats.totalOriginalSize - result.stats.totalNewSize;
    result.stats.compressionRatio = result.stats.totalOriginalSize > 0
      ? result.stats.totalSaved / result.stats.totalOriginalSize * 100 : 0;
    result.stats.duration = Date.now() - startTime;
    return result;
  }

  private async encode(input: string, output: string, options: ProcessOptions, source: Format, target: Format, metadata: Metadata) {
    const multiplePages = (metadata.pages ?? 1) > 1;
    const animation = source === 'gif' || source === 'webp';
    if (multiplePages && ((animation && target !== 'gif' && target !== 'webp') || (!animation && target !== 'tiff'))) {
      throw new FileError('unsupportedPages');
    }

    const image = sharp(input, { animated: multiplePages }).autoOrient();
    if (!options.removeExif) {
      image.keepMetadata();
      if (metadata.orientation && metadata.orientation !== 1) image.withMetadata({ orientation: 1 });
    }
    if (options.resize?.width || options.resize?.height) {
      image.resize({ ...options.resize, fit: options.resize.fit ?? 'inside', withoutEnlargement: true });
    }

    const quality = options.operation === 'convert' ? 80 : options.quality ?? 80;
    switch (target) {
      case 'jpg': image.flatten({ background: '#ffffff' }).jpeg({ quality, mozjpeg: true, progressive: true }); break;
      case 'png': image.png({ palette: false, compressionLevel: 9 }); break;
      case 'webp': image.webp({ quality, effort: 4 }); break;
      case 'avif': image.avif({ quality, effort: 4 }); break;
      case 'gif': image.gif(); break;
      case 'tiff': image.tiff({ compression: 'lzw' }); break;
    }
    await image.toFile(output);
  }
}
