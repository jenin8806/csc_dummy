# Cyber Security Club ITNU

The React site and Express API run together as one Render web service.

## Project layout

- `frontend/src/` contains the React pages, components, styles and imported images.
- `frontend/public/` contains the favicon, faculty portraits and optimized gallery photos.
- `backend/app.js` defines the shared Express application.
- `backend/routes/` and `backend/models/` contain API handlers and MongoDB schemas.
- `backend/server.js` starts the API and serves the built website in production.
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

## Render

Use **New > Blueprint** with this GitHub repository and the root `render.yaml`. It defines a single free Node web service on the `main` branch.

For manual setup choose **Web Service**, leave the root directory blank and use Node.js 22.

- Build command — `npm ci --omit=dev && npm ci --prefix frontend --include=dev && npm run build`
- Start command — `npm start`
- Health check — `/api/health`

Render provides the port. The frontend and API share a domain. Set `MONGODB_URI` in the service environment to enable recruitment submissions. Use a hosted database accessible from Render and keep its connection string out of Git. The site runs without MongoDB, but database-backed registration returns 503 until configured.

To check the combined production server locally, run `npm run build` followed by `npm start` and visit http://localhost:5000.

## Netlify (optional alternative)

1. Import the GitHub repository and choose `main`. Keep the base directory at the repository root.
2. Use the checked-in Netlify settings. The build installs frontend dependencies and publishes `frontend/dist`.
3. Set `MONGODB_URI` as a secret environment variable available to Functions. Use a hosted MongoDB database accessible from Netlify. Never put this value in a Vite variable or source file.
4. Deploy and check `/api/health`, `/events/past`, `/gallery` and a page refresh on `/team`. Test a recruitment submission with permission before opening applications.

The health endpoint reports the current function instance's connection state. MongoDB connects on first use. Without it, the site still loads and application submissions return HTTP 503.

The gallery uses the checked-in WebP images. Original event folders, local archives, dependencies, credentials and generated builds stay outside Git. No React Bits license key is needed to build this version.
