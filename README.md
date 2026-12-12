# Cafe HOM'17

A React and Vite website for Cafe HOM'17.

## Run locally

**Prerequisite:** Node.js

1. Install dependencies:

   ```sh
   npm install
   ```

2. Start the development server:

   ```sh
   npm run dev
   ```

The site runs at `http://localhost:3000`.

## Café data

Edit [`public/data/site.json`](public/data/site.json) to update the local café details. The `cafe.address` and `cafe.hours` fields are read from this file and shown in the Visit section and footer.

The site uses `public/data/site.json` when `VITE_DATA_URL` is empty or contains the `YOUR-SLUG` placeholder. If `VITE_DATA_URL` points to a public API, other café and menu data comes from that API; the address and hours are still taken from `public/data/site.json`.

To configure an API endpoint, copy [`.env.example`](.env.example) to `.env` and set `VITE_DATA_URL`. Leave it empty to use the local JSON file for all café data. Restart the dev server after changing environment variables.

## Production deployment

Deploy this as a static site:

1. Configure `VITE_DATA_URL` in the build environment, if needed. Vite embeds this value during the build. Leave it empty to use `public/data/site.json` for all café data; when using an API, address and hours continue to come from that local JSON file.
2. Install dependencies and build:

   ```sh
   npm ci
   npm run build
   ```

3. Publish the contents of the generated `dist/` directory to a static web host. The host must serve `index.html` for the site root and preserve the `/data/site.json` path used by the app.

After updating environment variables or café data, rebuild and redeploy the site.

## Checks

```sh
npm run lint
npm run build
```
