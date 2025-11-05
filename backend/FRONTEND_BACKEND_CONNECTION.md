# Frontend-Backend Connection Guide

This document explains how the frontend and backend are connected in this portfolio project.

## Architecture

- **Frontend**: React + Vite (runs on port 5173 by default)
- **Backend**: Express.js + MySQL (runs on port 5000)
- **Proxy**: Vite development server proxies `/api/*` requests to backend

## Configuration

### Vite Proxy (vite.config.js)

The Vite development server is configured to proxy all `/api/*` requests to the backend:

```javascript
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:5000',
      changeOrigin: true,
    },
  },
}
```

This means:
- Frontend makes requests to `/api/contact`, `/api/projects`, etc.
- Vite automatically forwards these to `http://localhost:5000/api/contact`, etc.
- No CORS issues in development

### API Utility (src/utils/api.js)

A centralized API utility file provides:
- Consistent error handling
- Reusable API functions for all endpoints
- Type-safe API calls

## Running the Application

### Development Mode

**Option 1: Run separately**
```bash
# Terminal 1: Start backend
npm run dev:backend

# Terminal 2: Start frontend
npm run dev
```

**Option 2: Run together**
```bash
npm run dev:all:backend
```

### Production Mode

In production, configure:
1. Set `VITE_API_URL` environment variable to your backend URL
2. Update `vite.config.js` proxy settings
3. Or configure CORS on the backend for your frontend domain

## API Endpoints Used by Frontend

### Contact Form (`src/components/Contact.jsx`)
- `POST /api/contact` - Submit contact form

### Projects (`src/components/Projects.jsx`)
- `GET /api/projects?featured=true&limit=20` - Fetch featured projects

### Skills (`src/components/Skills.jsx`)
- `GET /api/skills/category` - Fetch skills grouped by category

## Error Handling

All components include:
- Loading states while fetching data
- Error handling with user-friendly messages
- Fallback to default data if API fails
- Graceful degradation

## Testing the Connection

1. **Start the backend:**
   ```bash
   npm run dev:backend
   ```
   You should see: `🚀 Server running on http://localhost:5000`

2. **Start the frontend:**
   ```bash
   npm run dev
   ```
   You should see: `VITE v5.x.x ready in xxx ms`

3. **Test API connection:**
   - Open browser DevTools (F12)
   - Go to Network tab
   - Interact with the portfolio (submit contact form, view projects/skills)
   - Check that API requests are successful (status 200)

4. **Verify in browser console:**
   - Should see API calls to `/api/*` endpoints
   - No CORS errors
   - Data should load from backend

## Troubleshooting

### Backend not connecting
- Check MySQL is running
- Verify `.env` file in `backend/` folder exists with correct credentials
- Check backend logs for connection errors

### Frontend can't reach backend
- Verify backend is running on port 5000
- Check `vite.config.js` proxy configuration
- Restart both frontend and backend servers

### CORS errors
- In development, Vite proxy handles this automatically
- In production, configure CORS in `backend/index.js`

### Empty data
- Database might be empty - add projects/skills via API or database
- Check browser console for API errors
- Verify database schema is created (`backend/database/schema.sql`)

## Adding New API Endpoints

1. Create controller in `backend/controllers/`
2. Create route in `backend/routes/`
3. Add route to `backend/index.js`
4. Add API function to `src/utils/api.js`
5. Use in your component

Example:
```javascript
// In src/utils/api.js
export const myNewAPI = {
  getAll: () => apiFetch('/myendpoint'),
}

// In your component
import { myNewAPI } from '../utils/api'
const data = await myNewAPI.getAll()
```

## Production Deployment

For production:
1. Build frontend: `npm run build`
2. Set environment variables
3. Configure backend CORS for your domain
4. Set `VITE_API_URL` in frontend build environment
5. Deploy both frontend and backend

