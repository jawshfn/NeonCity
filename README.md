# Neon City

Neon City is a neon-themed incremental city-building game built with React. Players purchase buildings, collect currency, unlock achievements, and hire managers to automate progress.

This repository has been cleaned up so the React app lives at the project root.

## Screenshots

### Start Screen

<p align="center">
  <img src="public/screenshots/start-screen.png" alt="Neon City start screen" width="700">
</p>

### Gameplay Views

<table>
  <tr>
    <td align="center">
      <strong>City View</strong><br>
      <img src="public/screenshots/city-view.png" alt="Neon City city view" width="400">
    </td>
    <td align="center">
      <strong>Achievements</strong><br>
      <img src="public/screenshots/achievements.png" alt="Neon City achievements page" width="400">
    </td>
  </tr>
  <tr>
    <td align="center">
      <strong>Managers</strong><br>
      <img src="public/screenshots/managers.png" alt="Neon City managers page" width="400">
    </td>
  </tr>
</table>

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
