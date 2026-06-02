# Neon City

Neon City is a React portfolio project: a neon-themed incremental city-building game where players buy buildings, earn currency, unlock achievements, and hire managers to automate progress.

## Tech Stack

- React 18
- Redux Toolkit
- React Router
- GSAP
- Create React App / react-scripts

## Run Locally

```powershell
npm install
npm start
```

The app runs at `http://localhost:3000`.

## Build

```powershell
npm run build
```

## Test

```powershell
npm test -- --watchAll=false
```

## Deployment

The app is configured for GitHub Pages through the `homepage`, `predeploy`, and `deploy` settings in `package.json`.

```powershell
npm run deploy
```

## Portfolio Notes

This is an older Create React App project being cleaned up conservatively for portfolio presentation. The repository has been flattened so the React app now lives at the project root. Future cleanup can focus on removing unused code, improving tests, and modernizing dependencies only after the original project remains stable.
