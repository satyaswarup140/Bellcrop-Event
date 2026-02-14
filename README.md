# Event Discovery Platform — MERN Stack

A full-stack Event Management platform where users can browse, search, and register for events with authentication and protected dashboards.

## Tech Stack

Frontend:
- React (Vite)
- Redux Toolkit
- React Router
- Axios

Backend:
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs

## Features

- User registration & login
- JWT protected routes
- Browse events
- Search & filter events
- Event details page
- Register for events
- Prevent duplicate registration
- Capacity check
- User dashboard (registered events)

## Folder Structure

server/
models/
routes/
middleware/

client/
components/
pages/
store/
services/

## Run Locally

### Backend

cd server
npm install
npm run dev

### Frontend

cd client
npm install
npm run dev

## Seed Events

node seed.js

## Deployment

Frontend → Vercel  
Backend → Render  

Update API baseURL after deployment.

## Demo Flow

Register → Login → Browse → Search → Register Event → Dashboard
