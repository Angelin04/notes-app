# Full Stack Notes App

A modern full-stack Notes Management application built using React, Node.js, Express, Prisma, and JWT Authentication.

This application allows users to securely create and manage notes with separate Admin and User functionalities.

---

# Features

## Authentication
- User Registration
- User Login
- JWT Authentication
- Password Hashing using bcryptjs
- Password Show/Hide Toggle

## Notes Management
- Create Notes
- Edit Notes
- Delete Notes
- View Notes
- Created Date Display

## Admin Functionalities
- Admin Dashboard
- View All Users
- Add Users
- Edit Users
- Enable / Disable Users
- Prevent Admin Disable Logic
- Role-Based Access Control

## UI / UX
- Premium Dark Theme
- Responsive Layout
- Sidebar Navigation
- Modern Cards & Modals
- Custom Hover Effects
- Custom Favicon & Branding

---

# Tech Stack

## Frontend
- React
- React Router DOM
- Axios
- React Icons
- CSS

## Backend
- Node.js
- Express.js
- Prisma ORM
- JWT Authentication
- bcryptjs

## Database
- PostgreSQL / MySQL

---

# Project Structure

```bash
notes_app/
│
├── client/     # Frontend
│
└── server/     # Backend
```

---

# Installation & Setup

## 1. Clone Repository

```bash
git clone https://github.com/Angelin04/notes-app.git
```

---

# Frontend Setup

## 2. Navigate to Client

```bash
cd client
```

## 3. Install Dependencies

```bash
npm install
```

## 4. Run Frontend

```bash
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# Backend Setup

## 5. Navigate to Server

```bash
cd server
```

## 6. Install Dependencies

```bash
npm install
```

## 7. Configure Environment Variables

Create a `.env` file inside `server` folder.

Example:

```env
DATABASE_URL="your_database_url"
JWT_SECRET="your_secret_key"
PORT=5000
```

---

## 8. Prisma Migration

```bash
npx prisma migrate dev
```

---

## 9. Run Backend

```bash
npm run dev
```

Backend runs on:

```bash
http://localhost:5000
```

---

# Admin Access

Admin users can:

- Manage Users
- Enable / Disable Accounts
- View Dashboard
- Manage Their Own Notes

---

# GitHub Repository

https://github.com/Angelin04/notes-app

---
