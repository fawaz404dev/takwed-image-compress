# Frequently asked questions

## Does the app upload my images?

Image discovery, previews, and encoding run locally. Contact buttons open the relevant external app or website when selected. A saved JSON report may contain local paths and file names.

## Which Windows systems are supported?

The project builds x64 packages for Windows 10 and 11. Check [Releases](https://github.com/fawaz404dev/takwed-image-compress/releases) for Setup and Portable downloads. ARM64, macOS, and Linux packages are outside the current distribution scope.

## Can the app overwrite my original images?

Outputs receive a different name when the requested destination already exists. This applies when you use the input folder as the output folder too. For a separate set of results, keep **Create subfolders** selected or choose a dedicated output folder.

## Why is a picture missing from the list?

Check the extension against the [format matrix](FEATURES.md#format-matrix) and confirm the image sits directly inside the selected folder. If an image appears with an unavailable preview, the file may be damaged or its contents may differ from its extension.

## Why was a file skipped?

Convert Only can skip a file already in the target format when there are no other edits to apply. Compress Only can skip a file when re-encoding does not reduce its size. The results page shows the reason.

## Why did my output grow?

A format change or a higher quality setting can produce a larger file. PNG preserves image data through lossless encoding, so a PNG converted from a small JPEG can grow. Compare the final sizes shown in the results.

## Can I preserve animation or TIFF pages?

Use WebP for an animated GIF or WebP conversion. Use Compress Only for multipage TIFF. The app reports an error when the destination cannot retain the frames or pages.

## What should I do if a batch fails?

Check that the input and output folders are still available, then check write permissions and free space. Use **Retry failed files** after resolving the issue. If it continues, [open an issue](https://github.com/fawaz404dev/takwed-image-compress/issues) with the app version, Windows version, operation, format, and a shareable sample if available.

## Which languages and themes are available?

English and Arabic are available in **Settings**, along with light, dark, and system themes. English is used for a new profile. You can contribute translation fixes through the [contributing guide](CONTRIBUTING.md).
