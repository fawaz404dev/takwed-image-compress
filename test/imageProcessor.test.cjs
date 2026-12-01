const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { test } = require('node:test');
const sharp = require('sharp');
const { ImageProcessor } = require('../dist/main/imageProcessor');
const { FileManager } = require('../dist/main/fileManager');

async function fixture(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'takwed-test-'));
  t.after(() => fs.rm(root, { recursive: true, force: true, maxRetries: 4 }));
  const inputFolder = path.join(root, 'input');
  const outputFolder = path.join(root, 'output');
  await fs.mkdir(inputFolder);
  await fs.mkdir(outputFolder);
  const processor = new ImageProcessor();
  const image = (color = '#8b1453') => sharp({ create: { width: 120, height: 60, channels: 3, background: color } });
  return {
    inputFolder, outputFolder, image,
    process: (files, options = {}, progress, signal) => processor.processImages({
      inputFolder, outputFolder, files, operation: 'both', outputFormat: 'webp', ...options,
    }, progress, signal),
  };
}

test('uses unique output names even when batches overlap and never replaces an existing original', async (t) => {
  const f = await fixture(t);
  await f.image().jpeg().toFile(path.join(f.inputFolder, 'same.jpg'));
  await f.image('#0f65dd').png().toFile(path.join(f.inputFolder, 'same.png'));
  const original = path.join(f.inputFolder, 'same.webp');
  const existing = await f.image('#31ba2c').webp().toBuffer();
  await fs.writeFile(original, existing);

  const results = await Promise.all([
    f.process(['same.jpg', 'same.png'], { outputFolder: f.inputFolder }),
    f.process(['same.png'], { outputFolder: f.inputFolder }),
  ]);

  const outputs = results.flatMap(result => result.processed.map(file => file.output));
  assert.equal(new Set(outputs).size, 3);
  await Promise.all(outputs.map(file => sharp(path.join(f.inputFolder, file)).stats()));
  const remaining = await fs.readdir(f.inputFolder);
  assert.equal(remaining.length, 6);
  assert.deepEqual(await fs.readFile(original), existing);
});

test('removes metadata on request and keeps displayed orientation with either setting', async (t) => {
  const f = await fixture(t);
  const input = path.join(f.inputFolder, 'portrait.jpg');
  await f.image().withMetadata({ orientation: 6 }).withExifMerge({
    IFD0: { Artist: 'synthetic author' },
    IFD3: { GPSLatitudeRef: 'N', GPSLatitude: '30/1 0/1 0/1', GPSLongitudeRef: 'E', GPSLongitude: '31/1 0/1 0/1' },
  }).jpeg().toFile(input);
  assert.equal((await sharp(input).metadata()).orientation, 6);

  for (const removeExif of [true, false]) {
    const result = await f.process(['portrait.jpg'], { operation: removeExif ? 'convert' : 'both', outputFormat: 'jpg', removeExif, renamePattern: 'prefix' });
    assert.equal(result.stats.processedFiles, 1);
    const meta = await sharp(path.join(f.outputFolder, result.processed[0].output)).metadata();
    assert.deepEqual([meta.width, meta.height], [60, 120]);
    assert.ok(!meta.orientation || meta.orientation === 1);
    assert.equal(meta.exif?.includes(Buffer.from('synthetic author')) ?? false, !removeExif);
    if (removeExif) assert.equal(meta.exif, undefined);
  }
});

test('compression retains the input format and PNG output keeps the decoded pixels', async (t) => {
  const f = await fixture(t);
  const input = path.join(f.inputFolder, 'source.png');
  const bytes = await f.image('#db582b').png({ compressionLevel: 0 }).toBuffer();
  await fs.writeFile(input, bytes);
  const result = await f.process(['source.png'], { operation: 'compress', outputFormat: 'avif', quality: 10 });
  assert.equal(result.stats.processedFiles, 1);
  const output = path.join(f.outputFolder, result.processed[0].output);
  assert.equal(path.extname(output), '.png');
  assert.deepEqual(await sharp(output).raw().toBuffer(), await sharp(input).raw().toBuffer());
});

test('recognizes JPEG aliases and rejects invalid files before classifying them as skipped', async (t) => {
  const f = await fixture(t);
  await f.image().jpeg().toFile(path.join(f.inputFolder, 'photo.jpeg'));
  await fs.writeFile(path.join(f.inputFolder, 'broken.jpg'), 'not an image');
  await f.image().png().toFile(path.join(f.inputFolder, 'mismatch.jpg'));
  const result = await f.process(['photo.jpeg', 'broken.jpg', 'mismatch.jpg'], { operation: 'convert', outputFormat: 'jpg', createSubfolders: true });
  assert.equal(result.success, false);
  assert.deepEqual(result.skipped.map(item => item.reason), ['sameFormat']);
  assert.deepEqual(result.errors.map(item => item.reason), ['unreadable', 'unsupportedFormat']);
  assert.equal(result.stats.processedFiles + result.stats.errorFiles + result.stats.skippedFiles, 3);
  assert.ok(result.stats.skippedCopySize > 0);
});

test('tracks per-file progress and cancels before writing another output', async (t) => {
  const f = await fixture(t);
  await f.image().jpeg().toFile(path.join(f.inputFolder, 'one.jpg'));
  await f.image().jpeg().toFile(path.join(f.inputFolder, 'two.jpg'));
  const controller = new AbortController();
  const progress = [];
  const result = await f.process(['one.jpg', 'two.jpg'], {}, (event) => {
    progress.push(event);
    controller.abort();
  }, controller.signal);
  assert.deepEqual(progress, [{ completed: 1, total: 2, file: 'one.jpg' }]);
  assert.equal(result.cancelled, true);
  assert.deepEqual(await fs.readdir(f.outputFolder), ['one.webp']);
});

test('preserves animated frames in WebP and reports an incompatible target', async (t) => {
  const f = await fixture(t);
  const gif = Buffer.from('47494638396101000100800000000000ffffff21f904000a0000002c000000000100010000020244010021f904000a0000002c00000000010001000002024c01003b', 'hex');
  await fs.writeFile(path.join(f.inputFolder, 'animation.gif'), gif);
  const supported = await f.process(['animation.gif']);
  assert.equal(supported.success, true);
  assert.equal((await sharp(path.join(f.outputFolder, 'animation.webp')).metadata()).pages, 2);
  const incompatible = await f.process(['animation.gif'], { outputFormat: 'jpg' });
  assert.equal(incompatible.errors[0].reason, 'unsupportedPages');
  assert.equal(incompatible.success, false);
});

test('scans TIF with natural ordering and sends bounded WebP previews', async (t) => {
  const f = await fixture(t);
  await f.image().tiff().toFile(path.join(f.inputFolder, '10.tif'));
  await f.image().png().toFile(path.join(f.inputFolder, '2.png'));
  const files = new FileManager();
  const images = await files.scanFolder(f.inputFolder);
  assert.deepEqual(images.map(file => file.name), ['2.png', '10.tif']);
  const preview = await files.readThumbnail(images[1].path);
  assert.ok(preview.startsWith('data:image/webp;base64,'));
  const metadata = await sharp(Buffer.from(preview.split(',')[1], 'base64')).metadata();
  assert.ok(metadata.width <= 256 && metadata.height <= 192);
});
