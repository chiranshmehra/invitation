# Vanshika's Mehndi Invitation

A React (Vite) digital invitation for the mehndi night. It opens with a sealed envelope; tapping the seal reveals the details page with a live countdown, event details, dress code, RSVP and host families.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The output goes to `dist/`.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions** once.

Edit the text in `src/App.jsx` and the styles in `src/styles.css`. Images are in `public/`.
