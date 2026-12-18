Create the project using vite tool using this npm create vite@latest client

Install the dependencies such as bootstap and react-router-dom
npm install bootstrap react-router-dom

Maintain the components in 'components' folder

# Smart Study Planner 📚

## Project Overview

Smart Study Planner is a MERN Stack web application designed to help students organize their study schedules, manage study sessions, set reminders, and track their daily learning progress.

The application allows users to register, log in, and manage their personal study sessions securely.

## Technologies Used

### Frontend
- React.js
- Vite
- CSS
- JavaScript
- React Router DOM
- Fetch API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

### Development Tools
- Visual Studio Code
- Postman
- MongoDB Compass
- Git & GitHub

## Features

- User Registration and Login
- Secure Password Hashing
- JWT-based Authentication
- Add New Study Sessions
- View All Study Sessions
- Update Study Session Details
- Delete Study Sessions
- Mark Sessions as Completed
- Set Study Reminders
- View Personal Study Sessions
- Access Control for Individual Users

## Project Structure

```text
Smart-Study-Planner/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   └── sessionController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── StudySession.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── sessionRoutes.js
│   │
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd Smart-Study-Planner
```

### 3. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
node server.js
```

Server runs at:

```text
http://localhost:3000
```

### 4. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |

### Study Sessions

All study session routes require JWT authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/sessions` | Add a study session |
| GET | `/api/sessions` | Get all study sessions |
| GET | `/api/sessions/by-email?email=user@example.com` | Get sessions by email |
| PUT | `/api/sessions/:id` | Update a study session |
| DELETE | `/api/sessions/:id` | Delete a study session |
| PATCH | `/api/sessions/:id/status` | Update session status |

### Authorization

For protected API requests, include the JWT token in the request header.

```text
Authorization: Bearer YOUR_TOKEN
```

## Database Models

### User
- Name
- Email
- Password

### Study Session
- Subject
- Topic
- Study Date
- Duration
- Reminder Time
- Status
- User ID

## Application Workflow

1. User registers an account.
2. User logs in with email and password.
3. JWT token is generated for authentication.
4. User creates and manages study sessions.
5. User can update or delete study sessions.
6. User can mark study sessions as completed.
7. Each user can access only their own study sessions.

## Future Enhancements

- AI-based Study Recommendations
- Smart Study Schedule Generation
- Daily and Weekly Progress Reports
- Notification Reminders
- Study Performance Analytics



