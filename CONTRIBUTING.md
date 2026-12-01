# Contributing to Takwed Image Compress

Use English for issues, pull requests, commit messages, comments, and documentation. User-facing translations live in [the locale resources](src/shared/locales).

## Set up the project

Use Git, Windows x64, and Node.js 24 LTS. From a clone of this repository, run:

```powershell
npm ci
npm run dev
```

Use the committed npm lockfile. Include changes to `package-lock.json` when dependencies change.

## Before opening a pull request

1. Create a branch from `main` and keep the change focused.
2. Run `npm run build` and `npm test`.
3. For a renderer change, check English and Arabic layout, keyboard interaction, and light and dark themes.
4. For a packaging or asset change, build the Windows package and open it to verify the packaged app.
5. Update the relevant guide or changelog entry if users will see a change.

Tests use synthetic fixtures. Avoid committing personal images, real location metadata, machine-specific paths, or generated installers. If a sample is essential to a bug report, share an image you can redistribute and remove private metadata.

## Report a problem

Search [existing issues](https://github.com/fawaz404dev/takwed-image-compress/issues) first. Include the steps, expected and actual results, app version, Windows version, and whether the app came from Setup, Portable, or a development build. Use [private reporting](SECURITY.md) for security issues.

See the [application architecture](README.md#architecture-and-repository-layout) for source layout and the [release guide](docs/RELEASING.md) for Windows packaging.
