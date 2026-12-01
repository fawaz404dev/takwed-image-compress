# Project roadmap

Takwed Image Compress focuses on local, predictable batch image processing for Windows. The [feature reference](FEATURES.md) describes what the current code supports.

## Next priorities

| Area | Work | Validation |
| --- | --- | --- |
| Windows distribution | Establish signed releases and test the install, update, and uninstall paths. | Test Setup and Portable on clean Windows 10 and Windows 11 x64 environments. Verify icons and shortcuts. |
| File handling | Exercise interrupted batches, low disk space, permissions, and cloud-synced or network folders. | Confirm input files stay intact and results reflect what was written. |
| Large folders | Measure scanning, memory, preview latency, and encoding throughput with representative images. | Record reproducible timings and memory use across folder sizes and codecs. |
| Image fidelity | Expand orientation, color profile, animation, and multi-page test fixtures. | Compare rendered output and metadata for each supported destination. |
| Accessibility | Exercise screen readers, Windows scaling, and keyboard-only navigation in both languages. | Complete a batch and review errors without a mouse at the minimum supported window size. |

## Candidates for later releases

- Recursive scanning, individual file selection, and drag-and-drop.
- Saved presets, a before-and-after preview, and a batch history.
- Additional codecs or platforms when suitable decoders, packaging, and tests are available.

Candidate work has no scheduled release date. Propose changes in the [issue tracker](https://github.com/fawaz404dev/takwed-image-compress/issues).
