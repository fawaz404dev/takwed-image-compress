<div align="center">
  <img src="assets/icon-128.png" width="96" height="96" alt="Takwed Image Compress app icon">

  <h1>Takwed Image Compress</h1>

  <p><strong>Batch image compression and conversion for Windows.</strong><br>Choose a folder, process your images locally, and review every output.</p>

  <p>
    <a href="https://github.com/fawaz404dev/takwed-image-compress/actions/workflows/ci.yml"><img alt="Windows CI" src="https://github.com/fawaz404dev/takwed-image-compress/actions/workflows/ci.yml/badge.svg"></a>
    <a href="https://github.com/fawaz404dev/takwed-image-compress/releases"><img alt="Windows x64 downloads" src="https://img.shields.io/badge/Windows-x64-0078D4"></a>
    <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-2E7D32"></a>
  </p>

  <p><a href="https://github.com/fawaz404dev/takwed-image-compress/releases"><strong>Releases</strong></a> · <a href="USER_GUIDE.md">User guide</a> · <a href="FEATURES.md">Format support</a> · <a href="CONTRIBUTING.md">Contribute</a></p>
</div>

![Takwed Image Compress showing a folder of selected images and their previews in the Windows app](docs/images/batch-selection.webp)

## What it does

- **Compress, convert, or do both.** Keep each file's format in Compress Only, or choose JPEG, PNG, WebP, or AVIF as the conversion target.
- **Prepare a batch for delivery.** Resize to maximum dimensions, remove metadata including EXIF and location, and keep names or use a prefix, date, or UUID.
- **Protect the source files.** Outputs use unique names when a destination already exists, including when you save back to the input folder.
- **See what happened.** Follow progress, cancel a run, open the output folder, retry failed files, or export a JSON report with file names and sizes.
- **Work offline.** Image processing runs on your computer with Sharp. The app includes English and Arabic with light, dark, and system themes.

## Get the app

Use Windows 10 or 11 on x64. When a binary release is available, choose **Setup** for a guided install with shortcuts or **Portable** for a standalone download. See [GitHub Releases](https://github.com/fawaz404dev/takwed-image-compress/releases). If no binary is listed yet, build it from source below.

Select **Browse Folders**, choose the images you want, and select **Start Processing** to configure the batch. See the [user guide](USER_GUIDE.md) for output options and what counts as skipped.

## Supported formats

| Format | Read | Compress in original format | Convert to this format |
| --- | :---: | :---: | :---: |
| JPEG / JPG | Yes | Yes | Yes |
| PNG | Yes | Yes | Yes |
| WebP | Yes | Yes | Yes |
| AVIF | Yes | Yes | Yes |
| GIF | Yes | Yes | — |
| TIFF / TIF | Yes | Yes | — |

Compress Only preserves the input format and writes a separate output. Animated GIF and WebP can retain frames in WebP. Incompatible destinations are reported as file errors. See the [format and processing reference](FEATURES.md).

## Build from source

Install Git and Node.js **24 LTS**, the version used in CI. The package requires Node.js 22.12 or newer.

```powershell
git clone https://github.com/fawaz404dev/takwed-image-compress.git
Set-Location takwed-image-compress
npm ci
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run build` | Type-check and compile Electron and the renderer |
| `npm test` | Run image-processing regression tests |
| `npm run package:win:noadmin` | Build unsigned Setup and Portable executables in `release/` |

The app uses Electron, React, TypeScript, Vite, Tailwind CSS, and Sharp. See the [architecture](docs/ARCHITECTURE.md) and [release process](docs/RELEASING.md).

## Project links

[FAQ](FAQ.md) · [Changelog](CHANGELOG.md) · [Roadmap](PROJECT_PLAN.md) · [Issues](https://github.com/fawaz404dev/takwed-image-compress/issues) · [Security](SECURITY.md)

Developed by [Takwed Technology Solutions](https://www.takwed.net). The source code is available under the [MIT License](LICENSE).
