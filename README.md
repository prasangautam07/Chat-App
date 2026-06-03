# ChatApp

A full-stack real-time chat application built with React, Vite, Node.js, Express, MongoDB, and Socket.IO.

## Project Overview

ChatApp enables users to register, login, and chat in real time with authenticated sessions. The application supports user profile management, avatar uploads via Cloudinary, JWT-based authentication, and real-time presence status with Socket.IO.

## Key Features

- User registration, login, and logout with secure JWT authentication
- Protected routes for authenticated users
- Real-time messaging and online/offline status updates
- Chat room creation and message persistence in MongoDB
- Profile editing with avatar upload support
- REST APIs for users and chat management

## Technology Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Socket.IO client
- Backend: Node.js, Express, MongoDB, Mongoose, Socket.IO, JSON Web Tokens
- Authentication: JWT stored in secure cookies
- Media uploads: Cloudinary

## Folder Structure

- `Backend/` - Express server, API routes, MongoDB models, Socket.IO setup
- `Frontend/` - React app, authentication pages, chat UI, API service modules

## Setup

### Backend

```bash
cd Backend
npm install
npm run dev
```

The backend listens on port `5000` by default.

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

The frontend runs on Vite and typically opens at `http://localhost:5173`.

## Environment Variables

Create a `.env` file in `Backend/` with values like:

```env
PORT=5000
MONGODB_URI=<your-mongodb-connection-string>
ACCESS_TOKEN_SECRET=<secret-key>
REFRESH_TOKEN_SECRET=<secret-key>
```

Create a `.env` file in `Frontend/` with values like:

```env
VITE_BASE_URL=http://localhost:5000/api
VITE_CLOUDINARY_CLOUD_NAME=<your-cloudinary-cloud-name>
```

## Usage

1. Register a new account.
2. Login with your credentials.
3. View available users and start new chats.
4. Send real-time messages and receive online/offline status updates.
5. Update your profile details and avatar.
