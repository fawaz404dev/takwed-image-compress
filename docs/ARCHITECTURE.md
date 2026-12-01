# Application architecture

Takwed separates the desktop UI from filesystem access and image encoding. Images are processed locally.

```mermaid
flowchart LR
    User[Windows desktop UI] --> React[React renderer]
    React <-->|Typed API| Preload[Electron preload]
    Preload <-->|IPC| Main[Electron main process]
    Main --> F[Folder scan and preview queue]
    Main --> P[Batch processor]
    F --> S[Sharp and libvips]
    P --> S
    P --> O[Staging and unique output names]
```

| Path | Responsibility |
| --- | --- |
| [src/main](../src/main) | Window lifecycle, folder dialogs, IPC validation, file discovery, thumbnail generation, encoding, and output publication |
| [src/renderer](../src/renderer) | React views for selection, settings, progress, and results |
| [src/shared](../src/shared) | TypeScript contracts and English and Arabic locale data |
| [public/assets](../public/assets) | Runtime artwork copied into the renderer with relative asset URLs |
| [assets](../assets) | Windows icon assets and source brand artwork under `assets/brand/` |
| [test](../test) | Regression tests using generated fixtures |

## Processing lifecycle

1. The main process opens native selection dialogs and remembers the approved folders.
2. The main process scans supported extensions, filters out non-files, and returns a naturally sorted list.
3. The renderer requests thumbnails for visible cards. A small queue in the main process limits concurrently decoded previews.
4. The processor validates format and options, writes to a temporary file, then publishes it without replacing an existing destination. It emits per-file progress and returns structured results.
5. The renderer displays the results and can request opening the authorized output directory or saving a report through a native dialog.

The renderer runs with context isolation and sandboxing. Its preload exposes a limited API; the main process validates requests, window identity, and authorized paths. The production renderer has a content security policy.
