# Blog Platform

A production-ready blog platform built with React, Vite, Node.js, Express, MongoDB Atlas, and JWT authentication.

## Features

- User registration and login
- JWT authentication and protected routes
- Create, edit, delete blog posts
- View all blogs and single blog detail pages
- Add and delete comments for authenticated users
- Responsive UI with reusable React components
- MongoDB Atlas database with Mongoose models

## Project Structure

blog-platform/
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   ├── server.js
│   └── .env.example
├── .gitignore
└── README.md

## Getting Started

### 1. Clone repository

```bash
git clone <repo-url>
cd blog-platform
```

### 2. Backend setup

```bash
cd server
npm install
cp .env.example .env
```

Update `.env` with your MongoDB Atlas connection string and JWT secret.

```env
MONGODB_URI=your_atlas_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
PORT=5000
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend setup

```bash
cd ../client
npm install
```

Start the frontend app:

```bash
npm run dev
```

### 4. Access the application

Open the frontend at `http://localhost:5173`.

## Deployment

### GitHub
- Push the repository to GitHub
- Ensure `server/.env` is never committed, and backend secrets are stored in GitHub Secrets for CI or deployment.

### Netlify (Frontend)
- Create a new site from GitHub
- Set build command to `npm run build`
- Set publish directory to `dist`
- Add environment variable `VITE_API_URL` pointing to your deployed backend URL.

### Render (Backend)
- Create a new Web Service from GitHub
- Set build command to `npm install`
- Set start command to `npm start`
- Set environment variables:
  - `MONGODB_URI`
  - `JWT_SECRET`
  - `CLIENT_URL=https://your-frontend-url.netlify.app`
  - `PORT=5000`

## API Endpoints

Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`

Posts
- `GET /api/posts`
- `GET /api/posts/:id`
- `POST /api/posts`
- `PUT /api/posts/:id`
- `DELETE /api/posts/:id`

Comments
- `GET /api/comments/:postId`
- `POST /api/comments/:postId`
- `DELETE /api/comments/:commentId`

## Notes

- Store JWT in `localStorage` on the client
- Protected routes are available only to authenticated users
- The backend uses CORS and production environment values
