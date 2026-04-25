# MERIDIAN — Multi-Domain Intelligence Platform

A modular intelligence dashboard built with React + Vite.

## Modules
- **Commodity Signals** — AI-powered commodity trading signal analysis
- **AV Safety** — Waymo vs NHTSA autonomous vehicle safety dashboard
- **Book Intel** — Curated book recommendations with AI-powered discovery
- **Movie Night** — Father and son movie recommendations with watch tracking

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Deploy to Vercel

### Option A: CLI
```bash
npm install -g vercel
vercel
```

### Option B: GitHub
1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new
3. Import the repo
4. Vercel auto-detects Vite — click Deploy
5. Done. You get a URL like meridian-abc123.vercel.app

### Option C: Netlify
1. Push to GitHub
2. Go to https://app.netlify.com/start
3. Connect repo, build command: npm run build, publish dir: dist
4. Deploy

## Notes
- The Claude API calls work because the Anthropic API supports browser requests from any origin
- Book and movie watch/read state persists via localStorage
- To add new modules, create a component and add it to the MODS array in src/MeridianAll.jsx
