import { promises as fs } from 'fs';
import path from 'path';
import sharp from 'sharp';
import { ImageFile } from '../shared/types';
import { isImageName } from './imageProcessor';

const naturalOrder = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

export class FileManager {
  private readonly thumbnailWorkers = Array.from({ length: 4 }, () => Promise.resolve());
  private nextWorker = 0;

  async scanFolder(folderPath: string): Promise<ImageFile[]> {
    const entries = await fs.readdir(folderPath, { withFileTypes: true });
    const files: ImageFile[] = [];
    for (const entry of entries) {
      if (!entry.isFile() || !isImageName(entry.name)) continue;
      const filePath = path.join(folderPath, entry.name);
      try {
        const stats = await fs.lstat(filePath);
        if (!stats.isFile()) continue;
        files.push({ name: entry.name, path: filePath, size: stats.size,
          format: path.extname(entry.name).slice(1).toLowerCase() });
      } catch (error) {
        const code = (error as NodeJS.ErrnoException).code;
        if (code !== 'ENOENT' && code !== 'EACCES' && code !== 'EPERM') throw error;
      }
    }
    return files.sort((a, b) => naturalOrder.compare(a.name, b.name));
  }

  readThumbnail(filePath: string): Promise<string | null> {
    const worker = this.nextWorker;
    this.nextWorker = (worker + 1) % this.thumbnailWorkers.length;
    const preview = this.thumbnailWorkers[worker].then(() => this.createThumbnail(filePath));
    this.thumbnailWorkers[worker] = preview.then(() => undefined);
    return preview;
  }

  private async createThumbnail(filePath: string): Promise<string | null> {
    try {
      if (!(await fs.lstat(filePath)).isFile()) return null;
      const buffer = await sharp(filePath).autoOrient()
        .resize(256, 192, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 76 }).toBuffer();
      return `data:image/webp;base64,${buffer.toString('base64')}`;
    } catch {
      return null;
    }
  }
}
