<div align="center">
  <img src="assets/icon-128.png" width="96" height="96" alt="">

  <h1>Takwed Image Compress</h1>

  <p><strong>Offline batch image compression and conversion for Windows.</strong></p>

  <p>Select a folder, prepare images for delivery, and inspect the outcome of every file.</p>

  <p>Developed by <a href="#developed-by-takwed-technology-solutions"><strong>Takwed Technology Solutions</strong></a> in Mansoura, Egypt.</p>

  <p>
    <a href="https://github.com/fawaz404dev/takwed-image-compress/actions/workflows/ci.yml"><img src="https://github.com/fawaz404dev/takwed-image-compress/actions/workflows/ci.yml/badge.svg" alt="Windows CI"></a>
    <a href="https://github.com/fawaz404dev/takwed-image-compress/releases"><img src="https://img.shields.io/badge/Windows-x64-0078D4" alt="Windows x64"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-237346" alt="MIT License"></a>
  </p>

  <p>
    <a href="#features"><strong>Features</strong></a> ·
    <a href="#install-on-windows">Install</a> ·
    <a href="#application-tour">Application tour</a> ·
    <a href="#format-compatibility">Formats</a> ·
    <a href="#build-from-source">Build from source</a>
  </p>
</div>

<p align="center">
  <a href="docs/images/01-folder-picker-ar.png"><img src="docs/images/01-folder-picker-ar.png" width="1100" alt="Takwed Image Compress start screen in Arabic with the Browse Folders button and three-step sidebar"></a>
  <br><sub>The Windows desktop app in Arabic, showing the starting point for a new batch.</sub>
</p>

## Overview

Takwed Image Compress is a Windows desktop utility for photographers, designers, and teams that prepare folders of images for websites, client delivery, or sharing. The app combines selection, image processing, and reporting in a single local workflow.

## Features

### Folder previews and batch selection

- **See what will run.** Scan a folder and review its images by thumbnail, filename, format, and size. Select individual files or the entire folder, and check the batch count before opening the processing settings.
- **Work through large folders.** The preview grid uses pages and loads thumbnails near the visible area. Selection spans the entire folder, so moving between pages preserves the set you have chosen.

### Compression, conversion, and resizing

- **Choose how the batch is encoded.** Compress images while keeping their original formats, convert mixed inputs to a common format, or convert and set the encoder quality together. JPEG, PNG, WebP, and AVIF are available as conversion targets.
- **Apply consistent dimensions.** Set a maximum width, height, or both for gallery images and delivery copies. Resizing preserves the aspect ratio and avoids enlargement. [Processing modes](#processing-modes) · [Format compatibility](#format-compatibility)

### File naming, source protection, and privacy

- **Plan the output names and folders.** Keep the base names, generate UUIDs, or number the files with a prefix or date. Write to a chosen destination and optionally organize processed and skipped files in separate subfolders.
- **Preserve files already on disk.** When two inputs would produce the same output name or that name already exists, the app adds a numeric suffix such as `photo (2).webp`.
- **Keep image processing local.** Scanning, previews, and encoding run on your computer. Enable metadata removal to prepare copies without EXIF and GPS fields. Orientation is applied to the pixels before encoding. [Output organization](#output-naming-and-organization) · [Privacy details](#privacy-and-source-file-protection)

### Progress, reports, and desktop controls

- **Follow the batch and review each result.** Track completed files, cancel the run, and inspect which files were processed, skipped, or failed. See the actual output names and size changes, retry failures, or export a JSON report for delivery records.
- **Choose the interface that suits you.** Use English or Arabic with a right-to-left layout. Switch between light, dark, and system appearance, and select individual image cards with the keyboard. [Application tour](#application-tour) · [Batch reports](#batch-results-and-reports)

## Install on Windows

Takwed targets **Windows 10 and 11, x64**. Check the [GitHub Releases page](https://github.com/fawaz404dev/takwed-image-compress/releases) for available downloads. Use the [source build](#build-from-source) if there is no executable listed.

| Download | Choose it when |
| --- | --- |
| `Takwed-Image-Compress-Setup-<version>.exe` | You want a guided installation and Start menu or desktop shortcuts. |
| `Takwed-Image-Compress-Portable-<version>.exe` | You want to launch the app directly without running Setup. |
| `SHA256SUMS.txt` | You want to check that the downloaded executable matches the release artifact. |

When a checksum manifest is available, compare the matching entry with the value reported by PowerShell.

```powershell
Get-FileHash -LiteralPath '.\Takwed-Image-Compress-Setup-<version>.exe' -Algorithm SHA256
```

Substitute the exact filename you downloaded. The project's unsigned packaging command is documented under [Windows packaging](#windows-packaging).

## Quick start

### Select an input folder

1. Open the app and choose **Browse Folders**.
2. Select the folder containing the files you want to process. The app scans supported files directly inside that folder.
3. Review the thumbnails and adjust the selection. The app selects every discovered image initially. **Select All** and **Unselect All** apply across the full folder, including pages outside the current view.

### Configure the batch

1. Choose **Start Processing** to open the batch settings.
2. Select a processing mode. Choose a target format where that mode offers one.
3. Set the output folder, naming pattern, and any resize or metadata options.
4. Choose **Start Processing Now**. Progress advances as the app finishes files. If you cancel, outputs already published remain available.

### Review the results

Check how many files were processed, skipped, or failed. The results view pairs source names with their output paths and shows size changes. It also explains failures and skips. From there you can open the destination, retry failed files, export a JSON report, or start another batch.

## Application tour

These screenshots show how to start a batch, review the selected images, and configure processing in the Arabic interface. Open an image to inspect the full-resolution capture.

### Image selection

The grid shows each supported file's thumbnail, format, size, and selection state. Use the file cards to work with a subset or select the entire folder. Preview requests are limited to images near the visible area.

[![Arabic image selection screen with WebP thumbnails, file sizes, selection badges, and a 53-image batch count](docs/images/02-image-selection-ar.png)](docs/images/02-image-selection-ar.png)

<sub>All 53 detected images are selected. The sidebar shows the selected count and the share of the folder included in the batch.</sub>

### Processing settings

The settings screen puts the operation, target format, quality, naming, and destination in one place. Expand **Resize images** to constrain dimensions. Use **Edit image selection** to return to the grid before starting the batch.

[![Arabic processing settings showing Compress + Convert, WebP, 80 percent quality, the naming controls, and the output folder](docs/images/03-processing-settings-ar.png)](docs/images/03-processing-settings-ar.png)

<sub>This batch uses WebP at quality 80, keeps the original base names, creates output subfolders, and removes image metadata.</sub>

### Progress and results

During encoding, the app shows how many files have finished and the last completed file. Afterward, the result summary distinguishes successful, partial, failed, and cancelled batches. File-level rows are available beneath the summary.

### Language, appearance, and accessibility

Open **Settings** in the title bar to switch between English and Arabic with right-to-left layout, or choose a light, dark, or system theme. The app starts in English on a new profile and saves your preferences locally. Image selection uses keyboard-accessible checkboxes, and the window controls have accessible names.

## Processing modes

| Mode | Output format | Quality and skip behavior |
| --- | --- | --- |
| **Compress Only** | Same as the input | The quality control applies to JPEG, WebP, and AVIF. A file can be skipped when re-encoding produces no size reduction and no image edit is requested. A requested rename can instead produce an unchanged copy under the new name. |
| **Convert Only** | Selected target | JPEG, WebP, and AVIF use the fixed encoder quality for this mode. A file already in the target format can be skipped when no rename, resize, or metadata removal is needed. |
| **Compress + Convert** | Selected target | Uses the selected quality for JPEG, WebP, and AVIF. The app writes the converted output even if the new format produces a larger file. |

The quality scale runs from 10 to 100 where offered. It controls the encoder rather than a target file size. PNG output uses lossless encoding with no palette quantization. Resizing maintains the image's proportions and avoids enlargement.

## Format compatibility

| Input | Extensions | Compress Only | Convert or Compress + Convert |
| --- | --- | --- | --- |
| JPEG | `.jpg`, `.jpeg` | JPEG | JPEG, PNG, WebP, AVIF |
| PNG | `.png` | PNG | JPEG, PNG, WebP, AVIF |
| WebP | `.webp` | WebP | JPEG, PNG, WebP, AVIF for still images. WebP for animated input. |
| AVIF | `.avif` | AVIF for supported still images | JPEG, PNG, WebP, AVIF for supported still images |
| GIF | `.gif` | GIF | JPEG, PNG, WebP, AVIF for still images. WebP for animated input. |
| TIFF | `.tif`, `.tiff` | TIFF | JPEG, PNG, WebP, AVIF for single-page input. Use Compress Only to keep multiple TIFF pages. |

File extensions are accepted regardless of case. During processing, the decoded format must match the extension. Animated or multipage content that cannot be represented in the chosen target is reported as an error. JPEG fills transparent areas with white. The converter accepts the inputs above, and BMP, HEIC, SVG, and camera RAW are outside its current scope.

JPEG uses progressive MozJPEG encoding. TIFF compression uses LZW. A format change or a higher quality setting can increase the file size, so check the reported sizes for the outputs you intend to deliver.

## Example workflows

| Goal | Batch settings | What to verify |
| --- | --- | --- |
| Prepare a website gallery from JPEG and PNG sources | **Compress + Convert** to WebP, set maximum dimensions, and use a dedicated output folder. | Review a few converted files at the size they will appear on the site. Check that transparency and visual detail are acceptable. |
| Reduce a folder of JPEGs without changing the format | **Compress Only**, keep original names, and leave **Create subfolders** enabled. | Review the savings and skipped counts. Files that already encode efficiently may be skipped. |
| Share a selected set of photos | Enable **Remove image metadata** and choose a separate destination. Use resizing if recipients need smaller copies. | Inspect the published outputs, particularly for location metadata and orientation. |
| Deliver a traceable batch | Use **Prefix + numbering**, choose a dedicated output folder, and save the JSON report. | Match the delivered filenames to the report and resolve any errors shown there. |

## Output naming and organization

The default destination is the selected input folder. With **Create subfolders** enabled, new outputs go to `converted/` and copies of skipped files go to `skipped/`. Choose a separate destination when you want a self-contained delivery folder.

| Naming option | Example | Behavior |
| --- | --- | --- |
| Keep original name | `coastline.webp` | Keeps the base name while adapting the extension to the output. |
| UUID | `550e8400-e29b-41d4-a716-446655440000.webp` | Generates a random name for each processed output. |
| Prefix + numbering | `gallery_0001.webp` | Uses the entered prefix followed by a numbered index. |
| Date + numbering | `20261202_0001.webp` | Uses the local calendar date followed by a numbered index. |

Existing files are preserved. If `coastline.webp` already exists, the app tries `coastline (2).webp` and continues with higher suffixes until the name is available. This also handles inputs such as `coastline.jpg` and `coastline.png` that would otherwise generate the same output name.

## Batch results and reports

| Result | What it tells you |
| --- | --- |
| **Processed** | An output was published. The row shows the original name, output path, sizes, and size change. |
| **Skipped** | The file matched the target format or compression did not reduce its size. When a skipped copy is written, the report records its path. |
| **Errors** | The app could not complete the file, for example because the format was incompatible, an image could not be read, or writing failed. The error row identifies the file and the reason available to the app. |
| **Cancelled** | The run ended before finishing every input. Files already published can still be opened from the output folder. |

**Save report** exports a JSON record for the current batch. It includes the destination folder, per-file results, size totals, and elapsed time. The report can contain private filenames and paths, so review it before sharing.

The report's `processed`, `skipped`, and `errors` arrays can be read separately. Use `processed[].output` to identify published files, especially when using UUIDs or collision suffixes. If you aggregate file sizes, `totalNewSize` measures processed outputs and `skippedCopySize` measures copies of skipped files.

## Privacy and source file protection

- **Local processing.** Folder scanning, previews, and encoding run on your computer. The app opens external destinations only when you use a contact link.
- **Metadata controls.** Enable removal when preparing images for sharing. The encoder applies the original orientation to the pixels before removing metadata. When removal is off, metadata retention depends on the output format.
- **Separate outputs.** The processor stages new files and publishes them using names that do not replace existing files, even when the output folder is the source folder.
- **Recoverable file-level outcomes.** Partial success is reported and successful outputs remain available when another file fails or the batch stops.

If you want to confirm that a copy is ready to publish, inspect the **output** files and their metadata. Skipped copies can contain the original data.

## Build from source

Use **Windows x64**, Git, and **Node.js 24 LTS**, the version selected in CI. The package supports Node.js 22.12 or newer.

```powershell
git clone https://github.com/fawaz404dev/takwed-image-compress.git
Set-Location takwed-image-compress
npm ci
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm ci` | Installs the exact dependencies from `package-lock.json`. |
| `npm run dev` | Builds the Electron main process and opens the app with the local Vite development server. |
| `npm run build` | Type-checks and compiles the main process and renderer. |
| `npm test` | Runs regression tests with generated image fixtures. |
| `npm run package:win:noadmin` | Creates unsigned Setup and Portable executables in `release/`. |
| `npm run package:win` | Packages for Windows using the configured signing environment, if available. |

The regression suite covers collision handling, metadata removal and orientation, PNG pixel preservation, extension and format validation, progress and cancellation, animation, and thumbnail generation.

## Windows packaging

From a clean working copy, run the checks and package the application.

```powershell
npm ci
npm test
npm run package:win:noadmin
```

The Windows build produces a Setup executable, a Portable executable, and `release/win-unpacked/` for local smoke testing. The [Windows packages workflow](.github/workflows/windows-packages.yml) builds the executables on a manual run or a matching version tag and uploads them with a checksum manifest. Uploading a workflow artifact and publishing a GitHub Release are separate maintainer steps.

See the [release guide](docs/RELEASING.md) for signing, checksum verification, and clean-machine testing.

## Architecture and repository layout

```mermaid
flowchart LR
    A[React interface] <-->|Typed IPC| B[Electron preload]
    B <-->|Validated requests| C[Electron main process]
    C --> D[Folder discovery and thumbnails]
    C --> E[Image processing with Sharp]
    E --> F[Staged files and unique output names]
    E --> G[Progress and batch results]
    G --> C
```

The renderer handles the desktop interface with context isolation, sandboxing, and a production content security policy. The preload exposes a limited set of operations, and the main process validates the requesting window and authorized file paths. The main process also owns native dialogs, thumbnail generation, and encoding. Sharp handles image decoding and writing, and React renders the results.

| Location | Contents |
| --- | --- |
| [`src/main/`](src/main) | Electron entry point, IPC handlers, scanner, processor, and safe output publication |
| [`src/renderer/`](src/renderer) | React screens, styles, and desktop UI behavior |
| [`src/shared/`](src/shared) | Shared TypeScript contracts and English and Arabic locale resources |
| [`public/assets/`](public/assets) | Bundled artwork, flags, and application logos |
| [`assets/`](assets) | Windows icon files and original brand artwork |
| [`test/`](test) | Image-processing regression tests |
| [`docs/`](docs) | Release instructions, roadmap, historical audit, and screenshots |
| [`.github/`](.github) | CI, packaging, dependency updates, and contribution templates |

## Troubleshooting and support

- **Image missing or preview unavailable.** Check that the image is directly inside the selected folder and uses a supported extension. A damaged file or one whose contents differ from its extension may fail to open.
- **Batch fails to write.** Check that the source and destination folders still exist and that the destination is writable with sufficient free space. Fix the issue, then choose **Retry failed files**.
- **No size reduction.** Check the reported size and skip reason. An already efficient input or a change to a lossless format can leave the size unchanged or increase it.

For reproducible bugs or feature requests, include the app version, Windows version, processing mode, and input and output formats. Share sample images only if you have permission to distribute them. [GitHub Issues](https://github.com/fawaz404dev/takwed-image-compress/issues)

Report security concerns privately using the [security policy](SECURITY.md).

[Changelog](CHANGELOG.md) · [Roadmap](docs/ROADMAP.md) · [Contributing](CONTRIBUTING.md)

## Developed by Takwed Technology Solutions

<p align="center">
  <a href="https://takwed.net/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/assets/takwed-logo-dark.png">
      <source media="(prefers-color-scheme: light)" srcset="public/assets/takwed-logo.png">
      <img src="public/assets/takwed-logo.png" width="190" alt="Takwed Technology Solutions">
    </picture>
  </a>
</p>

**Takwed Technology Solutions** develops and publishes Takwed Image Compress. The company is based in **Mansoura, Dakahlia, Egypt**, and works across software development, UI and UX design, hosting, and digital marketing. This repository is the home of its open-source Windows image processing utility. [About Takwed](https://takwed.net/about) · [Company services](https://takwed.net/services)

| Contact route | Use it for |
| --- | --- |
| [Takwed official website](https://takwed.net/) | Company profile and services |
| [Contact Takwed](https://takwed.net/contact) · [info@takwed.net](mailto:info@takwed.net) | Business and project inquiries |
| [GitHub Issues](https://github.com/fawaz404dev/takwed-image-compress/issues) | Application bugs and feature requests |

## License and credits

The project source is distributed under the [MIT License](LICENSE). Copyright © 2024 Takwed Technology Solutions.

Built with [Electron](https://www.electronjs.org/), [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vite.dev/), and [Sharp](https://sharp.pixelplumbing.com/).
