# Chiransh & Vanshika · Wedding Invitation

A mobile-first React (Vite) invitation that recreates the animated reel design in code. It plays as a 9:16 story with a progress bar, scene transitions and a live countdown.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The output goes to `dist/`, with a copy at `dist/chiransh-invitation/index.html`.

## Edit the content

All text, dates, venues and links are in `src/content.js`. The design itself does not need to change when you update them.

- Names, family names and the message
- Event names, dates, times and venues
- The wedding date used for the countdown (`weddingDate`, IST)
- Venue name, address and map link

## Photos and music

- Put your photo at `public/images/couple.jpg`. Until it exists, a placeholder shows.
- Optional background music: put a file at `public/audio/invite.mp3`. Only use music you have the rights to use.

## Controls

- Tap **Tap to open** to start (this also starts the music).
- Tap the left edge to go back, the right edge to go forward, and the middle to pause or resume.
- The sound button in the top right mutes or unmutes the music.
- The last scene holds until you press **Replay**.
