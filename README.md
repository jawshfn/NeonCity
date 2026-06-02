# Neon City

Neon City is a React portfolio project: a neon-themed incremental city-building game where players buy buildings, earn currency, unlock achievements, and hire managers to automate progress.

## Project Location

The working React app is in the `high-grow` directory. This repository currently keeps the original nested app structure to preserve the old project safely. Flattening the repo so the React app lives at the repository root would be a good later cleanup step, but it is intentionally not part of this first pass.

## Tech Stack

- React 18
- Redux Toolkit
- React Router
- GSAP
- Create React App / react-scripts

## Run Locally

```powershell
cd high-grow
npm install
npm start
```

The app runs at `http://localhost:3000`.

## Build

```powershell
cd high-grow
npm run build
```

## Deployment

The app is configured for GitHub Pages through the `homepage`, `predeploy`, and `deploy` settings in `high-grow/package.json`.

```powershell
cd high-grow
npm run deploy
```

## Cleanup Notes

This is an older Create React App project. The current goal is to preserve the original app while making the repository easier to understand for reviewers and recruiters. A future cleanup pass could flatten the repository, remove unused artifacts, and consider modernizing the build tooling after the project is stable.
