/**
 * Creates a proper .ico file from multiple PNG sizes.
 * ICO format: header + directory + image data.
 * Sizes: 16, 32, 48, 256 (standard Windows ICO).
 */
const fs = require('fs');
const path = require('path');

function createIco(pngPaths, outputPath) {
  const images = pngPaths.map(p => fs.readFileSync(p));

  const count = images.length;
  // ICO header: 6 bytes
  // Directory entries: 16 bytes each
  // Then image data

  const headerSize = 6;
  const dirEntrySize = 16;
  const dirSize = count * dirEntrySize;

  let offset = headerSize + dirSize;

  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);     // Reserved
  header.writeUInt16LE(1, 2);     // Type: 1 = ICO
  header.writeUInt16LE(count, 4); // Number of images

  const dirs = [];
  const dataBuffers = [];

  for (let i = 0; i < images.length; i++) {
    const img = images[i];

    // Read PNG dimensions from IHDR chunk (bytes 16-23)
    const width  = img.readUInt32BE(16);
    const height = img.readUInt32BE(20);

    const dir = Buffer.alloc(16);
    dir.writeUInt8(width  >= 256 ? 0 : width,  0);  // 0 = 256
    dir.writeUInt8(height >= 256 ? 0 : height, 1);
    dir.writeUInt8(0, 2);  // Color count (0 = 256+)
    dir.writeUInt8(0, 3);  // Reserved
    dir.writeUInt16LE(1, 4); // Color planes
    dir.writeUInt16LE(32, 6); // Bits per pixel
    dir.writeUInt32LE(img.length, 8);  // Size
    dir.writeUInt32LE(offset, 12);     // Offset

    dirs.push(dir);
    dataBuffers.push(img);
    offset += img.length;
  }

  const ico = Buffer.concat([header, ...dirs, ...dataBuffers]);
  fs.writeFileSync(outputPath, ico);
  console.log(`ICO created: ${outputPath} (${(ico.length / 1024).toFixed(1)} KB, ${count} sizes)`);
}

// Use 16, 32, 48, 256 — standard Windows ICO sizes
const sizes = [16, 32, 48, 256];
const pngPaths = sizes.map(s => path.join(__dirname, '..', 'assets', `icon-${s}.png`));

// Check all files exist
const missing = pngPaths.filter(p => !fs.existsSync(p));
if (missing.length > 0) {
  console.error('Missing PNG files:', missing);
  process.exit(1);
}

createIco(pngPaths, path.join(__dirname, '..', 'assets', 'icon.ico'));
