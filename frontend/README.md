# Frontend - Portfolio Website

This is the frontend React application for the portfolio website.

## Structure

```
frontend/
├── src/              # React source code
│   ├── components/   # React components
│   ├── images/       # Image assets
│   ├── utils/        # Utility functions (API calls)
│   ├── App.jsx       # Main app component
│   ├── main.jsx      # Entry point
│   └── index.css     # Global styles
├── public/           # Static assets
├── index.html        # HTML template
├── vite.config.js    # Vite configuration
├── tailwind.config.js # Tailwind CSS configuration
└── postcss.config.js # PostCSS configuration
```

## Technologies

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Icons** - Icon library

## Development

Run from project root:
```bash
npm run dev
```

Or run with backend:
```bash
npm run dev:all:backend
```

## Build

```bash
npm run build
```

Build output will be in `frontend/dist/`

## Configuration

- **Vite Config** (`vite.config.js`) - Proxy setup for API calls
- **Tailwind** (`tailwind.config.js`) - Theme colors and styling
- **PostCSS** (`postcss.config.js`) - CSS processing

## API Integration

The frontend connects to the backend API via:
- Proxy in development (configured in `vite.config.js`)
- Direct API calls in production (via `src/utils/api.js`)

All API calls are centralized in `src/utils/api.js`.

