# Pranith Bitling — Portfolio

A responsive, single-page portfolio built with React and Vite. Profile, internship, project, education, skill, and certification content is maintained in `src/data.js`.

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local preview URL in the terminal.

## Quality checks

```bash
npm run lint
npm run build
npm run preview
```

## Deploy to Vercel

Import this project in Vercel and keep the detected Vite defaults:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

Alternatively, install the Vercel CLI and run `vercel` from the project directory. The downloadable resume is served from `public/assets/pranith-bitling-resume.pdf`.

## Updating personal details

Edit `src/data.js` to update profile links, skills, projects, education, or credentials.
