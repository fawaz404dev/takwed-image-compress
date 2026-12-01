# Historical audit of Takwed Image Compress 1.0.0

The November 24, 2026 audit assessed the Windows x64 source and unpacked build that preceded 1.0.1. It found three release blockers in the original build: an existing source could be overwritten, multiple successful results could refer to one output file, and the metadata removal option could retain location data. The assessments below describe that historical build. See the [1.0.1 changelog](../../CHANGELOG.md#101) and [current format reference](../../README.md#format-compatibility) for the updated behavior.

## Method and coverage

The audit matched the bundled JS, CSS, HTML, and main-side files to a fresh build. It launched the native app, inspected its accessibility tree, exercised the production renderer with controlled system responses, and separately drove the real Electron bridge. The processor was tested on synthetic images on Windows. Comparisons included file hashes, dimensions, frame counts, sizes, metadata, and counters.

The matrix crossed eight input extensions with four output formats. Additional tests covered collisions, all four naming rules, preparation and cleanup options, mixed outcomes, and batches containing no successful files. No personal photographs were used.

## File integrity and privacy

| ID | Impact | Finding in 1.0.0 |
| --- | --- | --- |
| F01 | Release blocker | JPEG and PNG inputs with a common base name produced two success records and one WebP output. The final file contained the second input. |
| F02 | Release blocker | With the input folder also selected as output and subfolders disabled, conversion replaced an existing source with the same destination name. A before-and-after hash showed the change. |
| F03 | Release blocker | Enabling metadata removal retained EXIF, artist, and GPS fields in a test JPEG. The unchecked path removed them. |
| F04 | High | The default encoder stripped orientation metadata without rotating the pixels. A fixture tagged as portrait remained 120×60 after losing its EXIF orientation. |
| F05 | High | A matching target format was skipped before metadata and naming options were applied. A skipped copy had the same hash as the original. |
| F06 | High | Repeated prefix-based batches restarted at 0001 and could replace earlier outputs. Date names used UTC. |
| F07 | High | Direct publication allowed output replacement and provided no safe staging boundary for failures or overlapping batches. |
| F08 | Medium | Free-form prefixes lacked Windows filename validation, and conflicts were not checked before processing. |

## Encoding and format support

| ID | Impact | Finding in 1.0.0 |
| --- | --- | --- |
| E01 | High | Compress Only sent an output format and could change the file's format using a setting hidden by the interface. |
| E02 | High | Convert Only inherited the quality value from a previous mode while hiding the slider. |
| E03 | High | Convert Only treated the JPG and JPEG extension aliases differently and unnecessarily re-encoded some files. |
| E04 | High | A bad file or a mismatched extension could be counted as a matching-format skip without validating its decoded content. |
| E05 | High | The scanner showed BMP files the installed encoder could not read, omitted TIF, and had fewer output formats than the documentation implied. |
| E06 | High | The encoding path could silently reduce animated or multi-page inputs to the first frame or page. A two-frame GIF became a one-frame WebP. |
| E07 | High | In a PNG fixture, palette quantization changed decoded pixels even at quality 100. |
| E08 | High | Transparency was silently flattened to black when converting the test PNG to JPEG. |
| E09 | High | The compression path accepted an output larger than its source without explaining the increase. |
| E10 | Medium | Resize worked in the engine but had no UI control. The watermark branch did not modify the output. |

## Discovery, previews, and batches

| ID | Impact | Finding in 1.0.0 |
| --- | --- | --- |
| W01 | High | A slow earlier folder scan could replace the images from a newer folder selection. |
| W02 | High | The interface lacked scanning, empty, and scan-failure feedback. One failed stat call could abort a scan. |
| W03 | Medium | Only direct children were scanned. Search, natural sort, and individual file selection were missing. |
| W04 | High | A large grid issued one full-file preview request for every image. A 1,000-entry fixture triggered 1,000 requests immediately. |
| W05 | Medium | Browser decode failures showed broken images, and the preview cropped rather than fitting the entire image. |
| W06 | High | Progress stayed at zero until the batch returned its final result. |
| W07 | High | The app offered no cancellation, failed-file retry, or coordinated close while a batch was running. |
| W08 | High | Failure to create output directories returned to the form without a usable error. |
| W09 | Medium | Leaving the processing view could discard options and lose the user's position in the batch. |
| W10 | Medium | Batches ran one image at a time, and real-world latency and memory were unmeasured. A small synthetic batch did not establish performance on large photos. |

## Results and interface

| ID | Impact | Finding in 1.0.0 |
| --- | --- | --- |
| R01 | High | All-failed batches reported success and displayed the completion banner. |
| R02 | High | Details omitted error reasons and output names. |
| R03 | High | A size increase displayed an invalid storage value and a double minus sign. Short jobs were shown as zero seconds. |
| R04 | High | One failed skip-copy counted as both a skip and an error. Statistics did not account for skipped copy size. |
| R05 | Medium | The results view could neither open the output folder nor export a report. Skip descriptions were not localized. |
| U01 | High | Packaged logo and flag URLs resolved to the volume root. The native window fell back to placeholder branding. |
| U02 | High | The frameless title bar lacked drag regions, and the custom window controls lacked accessible names and maximize state. |
| U03 | High | The action to continue appeared below the initial scroll area, and the window minimum constrained smaller displays. |
| U04 | High | Individual image selection and form controls lacked accessible semantics and keyboard or label behavior. |
| U05 | Medium | The sidebar implied clickable steps, nested scrolling increased navigation effort, and status was not announced appropriately. |
| U06 | Medium | Parts of the English interface remained Arabic, and bidirectional file names and number formats were inconsistent. |
| U07 | Medium | Reduced-motion preferences were ignored. Tests of the original white-on-brand gradient found low-contrast endpoints. |
| U08 | Medium | Settings advertised inactive notifications and updates. The About screen used a hard-coded version. |

## Security and delivery

| ID | Impact | Finding in 1.0.0 |
| --- | --- | --- |
| S01 | High | The production window disabled web security and lacked an explicit navigation and content policy. |
| S02 | High | Privileged work accepted unvalidated renderer arguments. IPC sender and file authorization needed tighter checks. |
| S03 | High | The packaged Electron major was out of support, and the audit flagged dependencies in the image stack and build toolchain. |
| S04 | High | The supplied output was an unpacked unsigned directory. A normal packaging attempt failed during executable resource preparation. |
| S05 | Medium | The build and unpacked executable disagreed on archive settings, branding, and resource placement. |
| S06 | Medium | The Vite build passed while an independent TypeScript check failed. The development and distribution commands lacked reliable verification gates. |
| S07 | Medium | Separate interface types drifted across the main and renderer layers. The contract did not consistently represent cancellation and invalid input. |
| S08 | Medium | The project license was absent from the unpacked app archive, and redistributable font rights were not established. |

## Remaining validation

The audit did not complete the native folder-picker-to-results workflow as an uninterrupted manual session. Clean Windows 10 and 11 machines, native installer and uninstall, multiple DPI scales, network drives, cloud-synced folders, disk exhaustion, and broader codec matrices remain important verification targets. See the [project roadmap](../ROADMAP.md).
