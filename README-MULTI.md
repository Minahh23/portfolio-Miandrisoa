# Developer Portfolio — Static, React & Vue Versions

This repo contains three versions of a responsive developer portfolio:

- **Static** (`/index.html`) — vanilla HTML/CSS/JS with Formspree contact form
- **React** (`/react-version`) — component-based with Vite, uses React hooks
- **Vue** (`/vue-version`) — Single File Components with Vite, Vue 3 Composition API

## Quick Start

### Static Version (No build step)

```bash
# Using Python
python -m http.server 8000

# Using Node/npm serve
npm install -g serve
serve -l 8000
```

Open `http://localhost:8000`

### React Version

```bash
cd react-version
npm install
npm run dev
```

Opens `http://localhost:5173`

### Vue Version

```bash
cd vue-version
npm install
npm run dev
```

Opens `http://localhost:5174`

## Build for Production

### React

```bash
cd react-version
npm run build
# Output in dist/
```

### Vue

```bash
cd vue-version
npm run build
# Output in dist/
```

## Customization

- Update `Your Name`, hero text, projects, and skills in each version
- Activate Formspree email: go to [formspree.io](https://formspree.io), create account, link your email
- Deploy React/Vue versions: Vercel, Netlify, GitHub Pages
- Deploy static version: Any static host (GitHub Pages, Netlify, etc.)

## Features

- Responsive design (mobile-first)
- Dark theme with accent colors
- Mobile nav toggle
- Contact form validation + Formspree integration
- Semantic HTML
- Accessible components (ARIA labels, focus management)

Each version shares the same design but offers different DX:
- **Static**: zero build time, lightweight, SEO-friendly by default
- **React**: familiar component model, large ecosystem
- **Vue**: simple single-file components, gentle learning curve
