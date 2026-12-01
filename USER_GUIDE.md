# User guide

Takwed Image Compress runs on Windows x64. Choose Setup or Portable from [GitHub Releases](https://github.com/fawaz404dev/takwed-image-compress/releases) when a binary is available. For a local build, follow the [README](README.md#build-from-source).

## Select images

1. Choose **Browse Folders** and select the folder containing your images.
2. Review the previews. The app selects every discovered image initially. Use the checkboxes or **Unselect All** to choose a subset.
3. Select **Start Processing** to open the batch settings. Use **Edit image selection** to return to the grid.

The scan includes supported files directly inside the chosen folder. Choose each nested folder separately. The grid uses pages for large selections, and **Select All** applies to the full folder.

## Configure the batch

| Setting | How it works |
| --- | --- |
| **Compress Only** | Retains the input format. If the re-encoded image is the same size or larger and no other image edits are requested, the app can skip it or save a renamed copy of the original. |
| **Convert Only** | Uses the selected target and a fixed encoder quality where applicable. A matching source can be skipped, copied under a requested name, or processed when metadata removal or resize is enabled. |
| **Compress + Convert** | Re-encodes in the selected target. The quality slider applies to JPEG, WebP, and AVIF. |
| **Rename Pattern** | Keep the base name, generate a UUID, number files with a custom prefix, or number them by local date. A name conflict gets a numeric suffix such as `photo (2).webp`. |
| **Resize images** | Enter one or both maximum dimensions in pixels. The app keeps the aspect ratio and avoids enlargement. |
| **Output Folder** | Uses the source folder initially. Choose another folder with the folder button. |
| **Create subfolders** | Writes processed outputs to `converted/`. Copies of skipped files, when created, go to `skipped/`. |
| **Remove image metadata** | Removes metadata such as EXIF and GPS during encoding. The app applies the original orientation to the pixels first. |

JPEG uses a white background for transparent areas. PNG uses lossless encoding. A converted or edited image can be larger than the source. See [format support and edge cases](FEATURES.md).

## Run and review

Select **Start Processing Now**. The progress display reports completed files. **Cancel batch** stops further work while retaining outputs already written.

The results page distinguishes successful, partial, failed, and cancelled batches. It shows original and output names, size changes, reasons for skipped files, and errors. Use **Open output folder** to find the files, **Retry failed files** to reopen settings for those inputs, or **Save report** to export a JSON report. A report contains local paths and file names. Review it before sharing.

![The batch results page showing five successful WebP outputs and the measured size change](docs/images/batch-results.webp)

## Change language or theme

Open **Settings** from the title bar. Choose English or Arabic, and Light Mode, Dark Mode, or System Default. The app saves these choices in its local profile.

See the [FAQ](FAQ.md) for troubleshooting or use the [issue tracker](https://github.com/fawaz404dev/takwed-image-compress/issues).
