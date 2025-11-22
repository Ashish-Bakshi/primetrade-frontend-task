
# Primetrade Frontend + Backend Assignment

Full-stack Web App with Authentication, Dashboard & CRUD (Next.js + Node.js + MongoDB)

This repository contains a complete implementation of the Frontend Developer Assignment required by Primetrade.

The project includes:

- Full frontend (Next.js 16, App Router, TypeScript, TailwindCSS)

- Full backend (Node.js, Express, TypeScript, MongoDB)

- JWT authentication

- Protected routes

- CRUD operations

- Full validation (Zod frontend + backend)

- Logging with correlation IDs

# Project Structure
```
/backend
  ├── src
  │   ├── controllers
  │   ├── routes
  │   ├── middlewares
  │   ├── validators
  │   ├── models
  │   ├── config
  │   └── utils
  ├── logs/server.log
  ├── package.json
  └── tsconfig.json

/frontend
  ├── app/
  ├── components/
  ├── context/
  ├── lib/
  ├── public/
  ├── styles/globals.css
  ├── next.config.js
  └── package.json
```
Both systems run independently but integrate via REST API.


## Tech Stack

**Client** 
- Next.js 16 (App Router)
- React + TypeScript 
- TailwindCSS 
- Axios 
- React Hook Form 
- Zod (validation)
- context api

**Server** 
- Node.js 
- Express.js  
- TypeScript 
- MongoDB  
- Mongoose
- JWT Authentication 
- Bcrypt password hashing 
- Zod request validation 
- Winston logging (with correlation ID middleware) 
- Error handling & secure server startup

# Features Implemented

## Authentication

- Register

- Login

- Logout

- Protected routes

- Get Profile

- Update Profile

- Delete Profile

## Dashboard

- Welcome card

- List of notes

- Searching & filtering

- Create new note

- Edit note

- Delete note

## CRUD Entity (Notes)

- Create Note

- Read Note

- Update Note

- Delete Note

- Search notes (?q=keyword)

## Validation

- Frontend: Zod + React Hook Form

- Backend: Zod validation middleware

- Inline error messages

## UI/UX 

- Tailwind UI

- Mobile responsive

- Smooth animations

## Logging

- Winston JSON logs

- Correlation IDs per request

- Request/response logs

- Error logs

- Stored in backend/logs/server.log


## Run Locally

Clone the project

```bash
  git clone https://github.com/Ashish-Bakshi/primetrade-frontend-task.git
```

Go to the project directory

```bash
  cd primetrade-frontend-task
```

Install dependencies and Run Backend & frontend

Backend
```bash
  cd backend 
```
```bash
  npm install
```
```bash
  npm run dev
```

Frontend

```bash
  cd frontend 
```
```bash
  npm install
```
```bash
  npm run dev
```
## Environment Variables

To run this project, you will need to add the following environment variables to your .env file  

### Backend

`PORT = "your port here"`

`MONGO_URI = "your MongoDB connection string here"`

`JWT_SECRET=your_jwt_secret`

`Frontend_URL = "your Frontend url here"`

### Frontend

`NEXT_PUBLIC_API_URL = "your Backend api url here"`


# Logging System
All backend logs are stored in: backend/logs/server.log

# Postman
- Add Token in parent folder of routes which is recieved after logging in and children routes will inherit the token and it need not to enter again and again.
- add id value whenever in a relevant route else it will not work.
