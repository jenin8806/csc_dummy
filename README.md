# Cyber Security Club ITNU

The React site and Express API deploy together on Netlify.

## Project layout

- `frontend/src/` contains the React pages, components, styles and imported images.
- `frontend/public/` contains the favicon, faculty portraits and optimized gallery photos.
- `backend/app.js` defines the shared Express application.
- `backend/routes/` and `backend/models/` contain API handlers and MongoDB schemas.
- `backend/server.js` starts the local API.
- `netlify/functions/api.js` runs the same API on Netlify.
- `netlify.toml` defines build settings, API rewrites and the React Router fallback.

## Local development

Use Node.js 22 and npm. Run from the repository root.

```sh
npm ci
npm ci --prefix frontend
npm run dev
```

Open http://localhost:3000. Vite forwards API calls to port 5000.
Copy `backend/.env.example` to `backend/.env` for a different local database or port.
Run `npm run build` for the static site, or `npm run preview --prefix frontend` to inspect it.

## Netlify

1. Import the GitHub repository and choose `main`. Keep the base directory at the repository root.
2. Use the checked-in Netlify settings. The build installs frontend dependencies and publishes `frontend/dist`.
3. Set `MONGODB_URI` as a secret environment variable available to Functions. Use a hosted MongoDB database accessible from Netlify. Never put this value in a Vite variable or source file.
4. Deploy and check `/api/health`, `/events/past`, `/gallery` and a page refresh on `/team`. Test a recruitment submission with permission before opening applications.

The health endpoint reports the current function instance's connection state. MongoDB connects on first use. Without it, the site still loads and application submissions return HTTP 503.

The gallery uses the checked-in WebP images. Original event folders, local archives, dependencies, credentials and generated builds stay outside Git. No React Bits license key is needed to build this version.
