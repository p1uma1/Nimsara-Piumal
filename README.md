# Nimsara Piumal · 3D Portfolio

An interactive portfolio built with **Three.js** (`WebGLRenderer` + `CSS3DRenderer`) and **Vite**.

- **3D desk** with an interactive HTML monitor screen and a rotating moon outside.
- **Floating Hogwarts-style CV letter** — hovers, spins, turns to face you on hover, and pops its wax seal open to reveal your CV on click or tap.
- **2D fallback** for portrait phones and browsers without WebGL (Three.js isn't downloaded until the device is in landscape).

## Getting started

```bash
npm install
npm run dev
```

## Updating content & your CV

- Drop your real CV at `public/cv.pdf` (a placeholder PDF is there now), or point `profile.cvUrl` in `src/content.js` to an external URL.
- Projects, skills and social links live in `src/content.js` and `src/component/monitorUI/monitorUI.html`.

## Deploying

```bash
npm run deploy
```

Builds to `dist/` and deploys with Cloudflare Wrangler (`wrangler.jsonc`).
