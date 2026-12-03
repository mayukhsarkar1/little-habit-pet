# Little Habit — Pet + Pocket Helper

A public, installable web version of the frog pet concept. Each visitor gets a separate pet saved in their own browser; there is no account or server-side collection of their notes.

## What visitors can do

- Care for a pixel frog, move it around its habitat, and see different expressions and reactions.
- Chat with a local helper that can save simple preferences, answer from its memory book, add tasks, and start a focus timer.
- Keep personal notes and tasks in the browser. Due reminders are shown while the page is open.
- Upload their own sound clips, preview them, and assign clips to pet actions. Audio is stored in that visitor's browser using IndexedDB.
- Install the site as a PWA and load its static interface offline after the first visit.

## Publish

This is a static site. Push the contents of this directory to a repository's `main` branch. The GitHub Actions workflow deploys the root folder to GitHub Pages. In repository Settings → Pages, set the source to **GitHub Actions** if it is not already selected. GitHub Pages publishes at `https://USERNAME.github.io/REPOSITORY/`.

## Privacy and limits

Pet data stays in local browser storage; audio blobs stay in IndexedDB on that device. This site has no cloud sync, shared accounts, or external AI connection. The helper is a local command-based assistant for small tasks and memory prompts, not an open-ended AI agent. Browser reminders are reliable while the site is open; mobile browsers may suspend timers in background tabs. Sound files are not included in the JSON pet backup.

## Add sounds later

Visitors can upload audio from the **Sounds** page at any time and assign a clip to Snack, Play, Nap, Praise, Discourage, or Tap. No source-code change is needed for their personal clips.

The frog PNGs are pixelated, transparent cutouts created from the user's supplied images. The self-harm depiction is not included in the active pet sprites.
