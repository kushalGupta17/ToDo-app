# TaskFlow — Full Stack Todo Application

TaskFlow is a modern, responsive full-stack task management
application that helps users organize daily tasks, track
progress, and improve productivity.

Built using the MERN stack with a clean dashboard interface
and persistent database storage.

## Features

- Create new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed or pending
- Filter all, active, and completed tasks
- Clear completed tasks
- Real-time task statistics within the dashboard
- Visual progress tracking
- Responsive user interface
- Persistent MongoDB storage
- Loading states and error handling

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS3
- Fetch API

### Backend
- Node.js
- Express.js
- REST API
- Mongoose

### Database
- MongoDB Atlas

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm
- Nodemon

## System Architecture

React Frontend
       |
       | HTTP Requests
       v
Express REST API
       |
       | Mongoose
       v
MongoDB Atlas

## Project Structure

```text
todo-app/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
├── server/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/kushalGupta17/ToDo-app.git
cd ToDo-app
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the server directory.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string.

Start the backend:

```bash
npm run dev
```

Backend URL:

http://localhost:5000

### 3. Configure the frontend

Open a separate terminal from the project root.

```bash
cd client
npm install
npm run dev
```

Frontend URL:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| PATCH | /api/tasks/:id/toggle | Toggle task status |

## Security

- Database credentials are stored in environment variables.
- Environment files are excluded from version control.
- Task data is validated using Mongoose.
- Sensitive database credentials are not included in the repository.

## Learning Outcomes

This project demonstrates practical experience with:

- Full-stack web development
- React state management
- RESTful API development
- CRUD operations
- MongoDB database integration
- Asynchronous JavaScript
- Responsive web design
- Git and GitHub version control
- Frontend and backend integration

## Future Improvements

- User authentication
- Personal task accounts
- Task categories and priorities
- Due dates and reminders
- Dark mode
- Drag-and-drop task organization
- Cloud deployment

## Author

Kushal Gupta

GitHub: https://github.com/kushalGupta17

---

If you find this project useful, consider giving it a star.