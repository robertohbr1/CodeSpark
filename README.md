# CodeSpark

CodeSpark is an interactive platform to practice JavaScript logic challenges directly in the browser.
You can open a challenge, write code in Monaco Editor, run tests, and track your progress.

## Main Features

- Challenge list with completion indicator.
- In-browser code editor (Monaco).
- Automatic challenge test execution.
- Per-challenge solution autosave in localStorage.
- Completed challenge tracking in localStorage.
- "Guia Rapido" modal with JavaScript tips.
- "Restaurar Original" action to reset current challenge code.

## Tech Stack

- React 19
- Vite 8
- Monaco Editor via `@monaco-editor/react`
- Lucide icons via `lucide-react`
- ESLint 10

## Prerequisites

- Node.js 18+ (recommended 20+)
- npm 9+

## Install and Run

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (usually `http://localhost:5173`).

## PowerShell Shortcut (Windows)

The file `Exec.ps1` can be used to run the project quickly:

```powershell
.\Exec.ps1
```

What it does:

- Enters the project folder.
- Runs `npm install` when `node_modules` does not exist.
- Starts Vite dev server with `npm run dev`.

## Available Scripts

- `npm run dev`: starts development server.
- `npm run build`: creates production build in `dist`.
- `npm run preview`: previews production build locally.
- `npm run lint`: runs ESLint.

## Project Structure

```text
src/
	App.jsx
	challenges.js
	CheatsheetModal.jsx
	CheatsheetModal.css
	index.css
	main.jsx
	utils/
		executeCode.js
```

## How Test Execution Works

- User code is executed dynamically for each challenge.
- Each test input is evaluated and compared against expected output.
- Results are displayed per test case and as an overall pass/fail status.

Note: this approach is intended for local learning usage in this app context.

## Persistence

- `algoQuest_codes`: stores code draft per challenge.
- `algoQuest_completed`: stores completed challenge IDs.

Both are stored in the browser `localStorage`.
