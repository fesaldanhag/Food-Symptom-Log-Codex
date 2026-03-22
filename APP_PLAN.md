# Food & Symptom Log App Plan

## Product Goal

Build a mobile-first health logging app for iOS and Android that helps users track:

- food intake
- bowel movements
- symptoms like migraines, headaches, tummy aches, and night sweats
- possible triggers over time

The app should feel gentle, cute, and easy to use daily, with pixel-art styling and a black-and-white UI softened by pastel accents.

## UI Direction

- Visual style: retro pixel diary
- Font: Source Code Pro
- Base colors: black, white, warm off-white
- Accent colors: pastel pink, mint, butter yellow, pale blue
- Icon style: pixelated food and symptom icons
- Mood: playful, calm, non-clinical

## Core MVP Screens

1. Home / Today
- quick add button
- timeline of meals, bowel logs, and symptoms
- easy view of what happened today

2. Add Log
- choose Food, Symptoms, or Poop
- add time, intensity, notes, and tags
- attach one or more symptom icons

3. Summary
- filter by last week, last month, or custom range
- show most common symptoms
- show foods that appear before symptoms
- generate a readable written summary

4. Profile / Settings
- reminders
- export preferences
- trigger categories

## Suggested MVP Features

- email or Apple/Google sign-in
- create and edit food entries
- create and edit bowel movement entries
- create and edit symptom entries
- symptom severity tracking
- time-based filters
- weekly/monthly summaries
- export summary as shareable text or PDF

## Recommended Tech Stack

For the fastest path to iOS + Android + website with one design system:

- Mobile app: React Native with Expo
- Website: Next.js
- Backend: Supabase
- Database: Postgres via Supabase
- Auth: Supabase Auth
- File storage: Supabase Storage
- Charts: lightweight chart library for React Native and web
- AI summaries: OpenAI API for optional natural-language symptom summaries

## Why This Stack

- one team can build mobile and web faster
- shared types and design tokens
- easier deployment and maintenance
- fast MVP iteration

## Data Model Outline

### User
- id
- name
- email
- timezone

### FoodEntry
- id
- user_id
- logged_at
- meal_type
- foods
- notes

### SymptomEntry
- id
- user_id
- logged_at
- symptom_type
- severity
- notes

### BowelEntry
- id
- user_id
- logged_at
- urgency
- notes

### SummaryReport
- id
- user_id
- range_start
- range_end
- generated_text

## Build Steps

1. Finalize UX and design system
2. Build mobile app shell and navigation
3. Create shared data model and backend
4. Build logging flows
5. Build summaries and trigger analysis
6. Add authentication and sync
7. Build web companion
8. Test on real devices
9. Prepare App Store and Play Store assets
10. Deploy backend, website, and mobile builds

## Deployment Plan

### Mobile
- iOS deployment through Apple App Store
- Android deployment through Google Play
- use Expo Application Services for builds and submissions

### Website
- deploy Next.js site to Vercel

### Backend
- host database and auth on Supabase

## Next Recommended Step

Turn the UI concept into:

- a proper design system
- a clickable prototype
- then the actual Expo app scaffold
