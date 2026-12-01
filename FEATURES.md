# Feature and format reference

## Format matrix

| Input | Accepted extensions | Compress Only | Conversion targets |
| --- | --- | --- | --- |
| JPEG | `.jpg`, `.jpeg` | JPEG | JPEG, PNG, WebP, AVIF |
| PNG | `.png` | PNG | JPEG, PNG, WebP, AVIF |
| WebP | `.webp` | WebP | JPEG, PNG, WebP, AVIF for still images. WebP for animation. |
| AVIF | `.avif` | AVIF | JPEG, PNG, WebP, AVIF for supported still images |
| GIF | `.gif` | GIF | JPEG, PNG, WebP, AVIF for still images. WebP for animation. |
| TIFF | `.tif`, `.tiff` | TIFF | JPEG, PNG, WebP, AVIF for single-page images |

Extensions are matched case-insensitively. At processing time the decoded format must match the extension. BMP, SVG, HEIC, camera RAW, and video are outside the supported input list. Encoders can reject inputs they cannot preserve, including incompatible multipage destinations or some edits on animated files.

## Encoding and metadata

- JPEG uses MozJPEG and progressive encoding. Transparent pixels are composited onto white.
- PNG uses lossless, non-paletted encoding. WebP and AVIF expose a quality setting in the applicable operations.
- GIF and TIFF are available as same-format compression outputs. The TIFF encoder uses LZW.
- The app applies orientation before encoding. It retains metadata where supported unless removal is selected. File properties and metadata support vary by target.
- File size can increase during format conversion or an edit. The report shows that increase.

## File handling

- The app processes one selected folder at a time. The grid requests bounded WebP thumbnails as needed.
- Existing output files are protected by non-overwriting publication. Names receive numeric suffixes if needed.
- Skipped copies are tracked separately from newly encoded outputs. The app can preserve skipped files unchanged in a separate folder.
- Cancellation is cooperative. It may wait for the current encoder to finish, and completed outputs remain available.
- A failed batch can be retried for individual failed inputs from the results page. A JSON report is available for the current batch.

For operating instructions, see the [user guide](USER_GUIDE.md).
