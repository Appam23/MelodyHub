# MelodyHub client

The MelodyHub frontend is built with Svelte 5 and Vite. For full project setup, server configuration, and available routes, see the [project README](../README.md).

## Run locally

Create a `.env.local` file in this directory:

```dotenv
VITE_API_URL=http://localhost:3000
```

Then run:

```sh
npm install
npm run dev
```

Start the server separately; see the project README for environment configuration. Set `VITE_API_URL` to the deployed API URL when building for production.

## Build

```sh
npm run build
npm run preview
```
