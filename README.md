# Food & Symptom Log App

Expo starter for the mobile app version of the food and symptom tracker.

## Current structure

```text
src/
  components/   reusable pixel UI pieces
  data/         mock timeline, symptoms, summary bars
  screens/      Home, Log, Summary, Profile
  theme/        colors, spacing, shared styles
  types.ts      shared TypeScript types
```

## Included in this starter

- custom black, white, and pastel design tokens
- Source Code Pro font setup
- mobile shell with bottom-tab navigation
- Today, Add Log, Summary, and Profile screens
- sample pixel-style cards and symptom chips
- cleaner component and screen separation for future features

## Install Node.js and npm on this Mac

This machine currently does not have `node`, `npm`, or `brew` installed.

The simplest path is:

1. Go to [nodejs.org/download](https://nodejs.org/en/download)
2. Download the current `LTS` macOS installer
3. Run the `.pkg` installer
4. Restart Terminal
5. Check the install:

```bash
node -v
npm -v
```

Node.js includes `npm`, so installing Node also installs npm.

## Run locally

After Node.js is installed:

```bash
npm install
npm run start
```

Then open the app in:

- iOS simulator
- Android emulator
- Expo Go

## Suggested next implementation steps

1. Replace mock data with real local state and forms.
2. Add persistent storage for logs.
3. Add Supabase authentication and syncing.
4. Build real summary generation and trigger detection.
5. Replace placeholder pixel blocks with final pixel-art assets.
6. Add the companion website with the same design system.
