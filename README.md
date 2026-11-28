# Shield Code — Desktop starter
A dark-themed coding workspace built with Electron.

## Features
- Editable HTML/CSS/JS and other text/code files, open/save dialogs
- Monaco editor with syntax highlighting (internet needed to load CDN version)
- HTML live preview pane
- Google search opened in your default browser
- Demo extension marketplace and terminal command interface
- Logo included (SVG)

## Build Windows EXE
Install Node.js LTS on Windows from https://nodejs.org/
Then in this folder:
1. Open Command Prompt/PowerShell
2. `npm install`
3. `npm start` to test
4. `npm run dist` to package an installer
The installer will be generated in `dist/Shield Code Setup.exe`.

This ZIP is the complete source project. An actual Windows EXE cannot be compiled in this environment; run the above build on Windows.
