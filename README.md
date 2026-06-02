# Neon City

Neon City is a neon-themed incremental city-building game built with React. Players purchase buildings, collect currency, unlock achievements, and hire managers to automate progress.

This repository has been cleaned up so the React app lives at the project root.

## Screenshots

Screenshots are not included yet. Add portfolio screenshots to `public/screenshots` using these filenames:

- `start-screen.png` - the opening tap-to-start screen
- `city-view.png` - the main building/currency view
- `achievements.png` - the achievements page
- `managers.png` - the managers page

Once screenshots are added, they can be displayed here:

```md
![Start screen](public/screenshots/start-screen.png)
![City view](public/screenshots/city-view.png)
![Achievements](public/screenshots/achievements.png)
![Managers](public/screenshots/managers.png)
```

## Features

- Incremental city-building gameplay with purchasable buildings
- Currency collection and per-building progress bars
- Building upgrades that increase earning potential
- Managers that automate collection after they are hired
- Achievement rewards for progression milestones
- Hash-based routing for game, achievements, and managers views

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

## Test

```powershell
npm test -- --watchAll=false
```

## Build

```powershell
npm run build
```

## Deployment

The app is configured for GitHub Pages through the `homepage`, `predeploy`, and `deploy` settings in `package.json`.

```powershell
npm run deploy
```

## Project Status

This is an older Create React App project that has been cleaned up while preserving the original gameplay and UI. The app remains on Create React App intentionally.
