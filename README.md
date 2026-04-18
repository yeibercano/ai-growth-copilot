# AI Growth Copilot

Production-style AI system with:
- Context engineering
- Model routing
- Evaluation layer
- Live metrics mock
- Architecture visualization
- Failure case analysis

## Tech Stack

- **React 18** - UI framework
- **Vite** - Fast build tool & dev server
- **TypeScript** - Type safety
- **React Router v6** - Client-side routing
- **Framer Motion** - Animation library
- **Vercel** - Deployment platform

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

### Preview

```bash
npm run preview
```

Preview the production build locally.

## Project Structure

```
src/
  ├── components/        # Reusable React components
  ├── pages/            # Page components
  ├── App.tsx          # Router setup
  ├── main.tsx         # React entry point
  └── index.css        # Global styles
public/                # Static assets
index.html             # HTML entry point
vite.config.ts         # Vite configuration
vercel.json            # Vercel deployment config
```

## Deployment to Vercel

The project is configured for Vercel deployment:

1. Push code to GitHub
2. Import project in Vercel dashboard
3. Deploy automatically on each push

The `vercel.json` file is pre-configured with:
- Build command: `npm run build`
- Output directory: `dist`
- Dev command: `npm run dev`

## Features

- ⚡ Lightning-fast dev server with Hot Module Replacement (HMR)
- 📦 Optimized production builds
- 🎯 TypeScript for type safety
- 🎨 Framer Motion animations
- 🔀 Client-side routing with React Router
- 🚀 Ready for Vercel deployment
