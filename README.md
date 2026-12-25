<p align="left"><img src="public/pwa-512x512.png" width="96" alt="ShabbatStudio icon"></p>

# Zemiros Press — Shabbat Table Songs & Custom Bentcher Studio

A curated Shabbat Zemirot anthology featuring vowelized Hebrew, transliteration, English translation, historical essays, audio recordings, and a custom bentcher studio (repository name: shabbatstudio; app metadata name: "Zemirot Archive"). Built with React, TypeScript, Vite and Firebase; installable as a PWA.

## Features

- Zemirot collections by tradition (including Chabad and Sephardic/Yemenite) and holiday, with a song reader view
- Bentcher studio with preview and emblem, plus a place-cards studio and QR codes
- Audio archive/panel with recording support and community melodies
- Hebrew glossary, kids' prompts and Russian translations
- Shabbat times calculation and transliteration utilities

## Run

Requires Node.js. Copy `.env.example` to `.env` and set `GEMINI_API_KEY` (used for Gemini AI calls). Firebase configuration lives in `firebase-applet-config.json` / `firestore.rules`.

```sh
npm install
npm run dev     # vite --port=3000 --host=0.0.0.0
npm run build   # vite build
npm run preview
```

**Mirrors:** [GitHub](https://github.com/testednation/ShabbatStudio) · [GitLab](https://gitlab.com/ibay770/shabbatstudio) · [GitFlic](https://gitflic.ru/project/ibay770/shabbatstudio)
