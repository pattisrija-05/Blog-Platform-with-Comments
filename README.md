# Blog Platform

A full-stack blog platform built with React, Express, Node.js, MongoDB, and JWT authentication.

## Features

- Register and login with JWT authentication
- Protected account, post creation, editing, deletion, and commenting
- Create, edit, delete, and view blog posts
- Logged-in users can comment on posts
- Responsive React UI
- RESTful Express API with basic error handling

## Project Structure

```text
client/   React frontend
server/   Express + MongoDB backend
```

In production, the backend serves the built React website from `client/dist`, so the whole app runs from one URL.

## Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Create `server/.env` from the example:

```bash
cp server/.env.example server/.env
```

3. Update `server/.env` with your MongoDB connection string and JWT secret.

4. Start the development servers:

```bash
npm run dev
```

Frontend: http://localhost:5173

Backend API: http://localhost:5055/api

## Run as One Website

Build the React app and serve it from Express:

```bash
npm run website
```

Website and API: http://localhost:5055

The API routes are still available under `/api`, for example:

```text
http://localhost:5055/api/health
```
