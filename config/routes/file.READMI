# Task Manager API

## Overview

This project is a secure and scalable RESTful API for a Task Management application built using Node.js and Express.js. It allows users to register, authenticate, and manage their tasks with full CRUD functionality.

The application demonstrates integration with both SQL and NoSQL databases:

* PostgreSQL is used for user management
* MongoDB is used for task management

---

## Tech Stack

* Node.js
* Express.js
* PostgreSQL (pg)
* MongoDB (mongoose)
* JWT (Authentication)
* bcrypt.js (Password hashing)
* dotenv (Environment variables)

---

## Features

### User Management

* User registration with unique email and hashed password
* User login with JWT authentication
* Secure profile endpoint

### Task Management

* Create a new task
* View all tasks (only user's own tasks)
* View a specific task by ID
* Update task (partial updates supported)
* Delete task

### Security

* JWT-based authentication
* Password hashing using bcrypt
* Protected routes
* Users cannot access other users' tasks

### Error Handling

* Global error handling middleware
* Proper HTTP status codes

---

## Folder Structure

backend/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── server.js
├── package.json

---

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/task-manager-api.git
cd task-manager-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Create a `.env` file based on `.env.example`:

```env
PORT=5000
JWT_SECRET=your_secret

PG_URI=postgresql://user:password@localhost:5432/taskdb
MONGO_URI=mongodb://127.0.0.1:27017/taskdb
```

### 4. Setup Databases

#### PostgreSQL

Create database and table:

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password TEXT NOT NULL
);
```

#### MongoDB

Ensure MongoDB is running locally.

---

### 5. Run the server

```bash
node server.js
```

Server will start on:

```
http://localhost:5000
```

---

## API Endpoints

### Auth Routes

| Method | Endpoint           | Description      |
| ------ | ------------------ | ---------------- |
| POST   | /api/auth/register | Register user    |
| POST   | /api/auth/login    | Login user       |
| GET    | /api/auth/profile  | Get user profile |

---

### Task Routes (Protected)

| Method | Endpoint       | Description     |
| ------ | -------------- | --------------- |
| POST   | /api/tasks     | Create task     |
| GET    | /api/tasks     | Get all tasks   |
| GET    | /api/tasks/:id | Get single task |
| PATCH  | /api/tasks/:id | Update task     |
| DELETE | /api/tasks/:id | Delete task     |

---

## Authentication

All task routes require a JWT token in header:

```
Authorization: Bearer <token>
```

---

## Design Decisions

* PostgreSQL is used for structured user data and strong consistency.
* MongoDB is used for flexible and scalable task storage.
* JWT enables stateless authentication.
* Middleware ensures secure access control and separation of concerns.

---

## Error Handling

* 400 Bad Request → Invalid input
* 401 Unauthorized → Missing/invalid token
* 403 Forbidden → Access denied
* 404 Not Found → Resource not found
* 500 Internal Server Error → Server failure

---

## Demo

The project demonstrates:

* User registration and login
* Task creation, update, deletion
* Secure access control (user-specific tasks)
* Proper validation and error handling

---

## Conclusion

This project follows RESTful API design principles, secure authentication practices, and clean architecture, making it scalable and maintainable.
