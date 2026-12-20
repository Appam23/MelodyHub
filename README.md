# MelodyHub

MelodyHub is a music-learning website with a Svelte frontend and an Express API. It includes course discovery, account registration and login, a student dashboard, and a contact form.

## Features

- Browse guitar, piano, vocal training, and music theory courses.
- Register and sign in with email and password using Better Auth.
- View the student dashboard.
- Send contact-form messages by email.

## Project structure

```text
client/   Svelte 5 and Vite frontend
server/   Express API, Better Auth, MongoDB, and email configuration
```

## Requirements

- Node.js and npm
- MongoDB connection string
- SMTP credentials for the contact form

## Setup

### 1. Configure the server

Create `server/.env` with the following values. Replace the placeholders with your own local configuration and credentials; do not commit this file.

```dotenv
PORT=3000
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017
DB_NAME=melodyhub
BETTER_AUTH_SECRET=replace-with-a-long-random-secret
BETTER_AUTH_URL=http://localhost:3000
EMAIL_HOST=smtp.example.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-smtp-user
EMAIL_PASS=your-smtp-password
EMAIL_TO=recipient@example.com
```

`PORT` and `DB_NAME` are optional; the server defaults to port `3000` and database `melodyhub`. The other values are used by authentication, MongoDB, and the contact email service.

Install dependencies and start the API:

```sh
cd server
npm install
node server.js
```

The API connects to MongoDB before it starts listening.

### 2. Start the frontend

Create `client/.env.local` with the local API URL:

```dotenv
VITE_API_URL=http://localhost:3000
```

In another terminal:

```sh
cd client
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). The `VITE_API_URL` value is used by authentication and contact-form requests.

## Production build

Build and preview the frontend from the `client` directory:

```sh
npm run build
npm run preview
```

For a Render Static Site, set `VITE_API_URL` to the deployed backend URL in the service's environment variables, then redeploy.

## Main routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/courses` | Course catalogue |
| `/courses/:slug` | Course details (placeholder) |
| `/about` | About MelodyHub |
| `/contact` | Contact form |
| `/login` | Sign in |
| `/register` | Create an account |
| `/dashboard` | Student dashboard |
