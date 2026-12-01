# Windows packaging and releases

## Build locally

Use Windows x64 and Node.js 24 LTS.

```powershell
npm ci
npm test
npm run package:win:noadmin
```

The build creates `release/win-unpacked/` for smoke tests and these two deliverables:

- `Takwed-Image-Compress-Setup-<version>.exe`
- `Takwed-Image-Compress-Portable-<version>.exe`

The `package:win:noadmin` command builds unsigned binaries and still embeds the application icon. Use `npm run package:win` from a properly configured signing environment for signed Windows files. Keep signing material outside version control.

## Build with GitHub Actions

Run **Windows packages** from the Actions tab or push a matching `v<version>` tag after the source changes have been reviewed. The workflow checks the tag against `package.json`, builds the two Windows x64 executables, and uploads them with a `SHA256SUMS.txt` manifest as a workflow artifact. A maintainer can download the artifact and attach the verified files to a GitHub Release.

## Verify before publishing

- Launch Portable and open Setup on a clean Windows test machine. Check installation, app launch, shortcuts, the taskbar icon, and uninstallation for Setup.
- Run a small batch with two source files that produce the same destination name. Check the output names, original files, and report.
- Check artwork, English and Arabic, and installed app metadata.
- Check Authenticode status for each executable. If unsigned, label the release accordingly. Recalculate the manifest after every signing or packaging operation.

```powershell
Get-AuthenticodeSignature .\release\*.exe
Get-FileHash .\release\*.exe -Algorithm SHA256
```

## GitHub repository settings

Use the English repository description **Offline batch image compression and conversion for Windows, powered by Electron and Sharp.** Keep the website and relevant topics in the GitHub About panel. Issues, security advisories, Actions, and Releases are the public entry points. The default branch is `main`.
