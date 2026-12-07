# Hebrew ↔ English Keyboard Converter

A lightweight app that converts text typed with the wrong Hebrew or English keyboard layout. It also includes a character counter and is packaged as a desktop app with Electron.

## Features

- Convert text between Hebrew and English keyboard layouts.
- Count total characters and characters excluding whitespace.
- Open the games linked from the app.
- Run as a desktop app on Windows and macOS.

## Download and install

Download the latest release from [GitHub Releases](https://github.com/steinberguriel-ctrl/keyboard/releases/latest).

- **Windows:** Download the `.exe` installer, run it, and follow the setup prompts.
- **macOS:** Download and open the `.dmg` file, then follow the installation instructions.

If no release is available for your platform, build the app from source using the instructions below.

## Run from source

Requirements: Node.js 20 or later and npm.

```bash
npm ci
npm start
```

Run the test suite with:

```bash
npm test
```

## Build

Run the command for your target platform:

```bash
npm run dist:win
npm run dist:mac
npm run dist:linux
```

Build artifacts are written to `dist/`.

The GitHub Actions workflow builds Windows and macOS packages. It can be started manually to build artifacts, or triggered by pushing a version tag (for example, `v1.0.9`) to build and attach them to a GitHub Release:

```bash
git tag v1.0.9
git push origin v1.0.9
```

## Privacy and telemetry

The app asks for a player name and age, stores them locally, and sends these profile details to its private analytics endpoint during initial setup or when the profile is updated. Text typed or converted in the app is not transmitted. For details, see the [Privacy Policy](PRIVACY.md).

## Code signing

Code signing for this project is supported by the [SignPath Foundation](https://signpath.org/). We thank the foundation for supporting code signing for open-source projects.

## License

See [`LICENSE`](LICENSE).

## Trademarks & Assets

While the source code of this project is licensed under the MIT License, the **KeyConvert** name, logo, and custom visual assets (`assets/` or `icon.*`) are not covered by the MIT License and remain the exclusive property of the author.
