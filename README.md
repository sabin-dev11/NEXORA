# NEXORA – Smart Task Management Application

NEXORA is a full-stack task management application that helps users organize, manage, and track their daily tasks. Users can create an account, securely log in, and manage their personal tasks through a clean and responsive dashboard.

## Features

- User registration and login
- JWT-based authentication
- Protected dashboard routes
- Create, view, edit, and delete tasks
- Mark tasks as completed or pending
- Search and filter tasks
- Task statistics
- Loading states and error notifications
- MongoDB database integration

## Technologies Used

**Frontend**
- React
- Vite
- Axios
- React Router
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs

## Project Structure

```text
NEXORA/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── services/
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd NEXORA
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
```

Start the backend:

```bash
npm run dev
```

### 3. Set up the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in |
| GET | `/api/dashboard` | Access protected dashboard |
| GET | `/api/tasks` | Retrieve tasks |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:id` | Retrieve one task |
| PUT | `/api/tasks/:id` | Update a task |
| PATCH | `/api/tasks/:id` | Partially update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Security

Passwords are hashed using bcryptjs, and protected API routes use JWT authentication. Environment variables are used to keep database credentials and authentication secrets outside the source code.

## Author

Developed as an academic full-stack web development project.