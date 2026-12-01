# Changelog

## 1.0.1

### Fixed

- Prevent output name collisions and protect existing source files, even when the selected output folder is the input folder.
- Remove EXIF and GPS when requested and normalize image orientation before encoding.
- Keep the input format in Compress Only, preserve animated frames in compatible outputs, and report incompatible files.
- Restore bundled logos, language icons, and the Windows executable and taskbar icon.

### Added

- Live progress, cooperative cancellation, localized batch results, retries for failed files, and JSON report export.
- Resize controls, bounded previews, keyboard-selectable image cards, and Windows Setup and Portable builds.

### Repository

- English documentation and Windows package metadata, with English as the default for new profiles and Arabic available in Settings.
- A committed npm lockfile, Windows CI, a packaging workflow, and GitHub contribution and security files.
- Windows system typography, allowing the public source and installers to omit separately licensed font binaries.

## 1.0.0

- Initial Windows desktop app for batch image compression, conversion, renaming, folder selection, and result summaries.

Planned work and validation targets are listed in the [roadmap](PROJECT_PLAN.md).
