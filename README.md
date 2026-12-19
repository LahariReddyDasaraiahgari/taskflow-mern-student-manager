# TaskFlow – Student Task Manager

A full-stack MERN application designed to help students organize, manage, and track their daily academic tasks efficiently.

## Project Description

TaskFlow is a student task management application developed using MongoDB, Express.js, React.js, and Node.js. It provides a dashboard where students can create tasks, update task details, set priorities and deadlines, and track their progress.

## Features

- **Add Tasks:** Create tasks with a title, description, priority, and due date.
- **View Tasks:** Display tasks in an organized dashboard.
- **Edit Tasks:** Update existing task details.
- **Delete Tasks:** Remove tasks that are no longer needed.
- **Task Completion:** Mark tasks as completed or pending.
- **Priority Management:** Set Low, Medium, or High priority.
- **Due Dates:** Assign deadlines to tasks.
- **Search:** Find tasks using their titles.
- **Filter:** Filter tasks by completion status.
- **Dashboard Statistics:** View total, pending, and completed task counts.
- **Database Storage:** Store task information in MongoDB Atlas.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| JavaScript | Application functionality |
| CSS | Styling and responsive layout |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | Database schema and operations |
| Axios | Frontend-backend communication |
| Lucide React | Icons |
| Git and GitHub | Version control and project hosting |
| Visual Studio Code | Development environment |
| Code0 | AI-assisted development support |

## Application Architecture

TaskFlow follows a client-server architecture.

1. **Frontend:** React.js displays the user interface and handles user interactions.
2. **API Communication:** Axios sends HTTP requests to the backend.
3. **Backend:** Node.js and Express.js process API requests.
4. **Database Layer:** Mongoose manages communication with MongoDB.
5. **Database:** MongoDB Atlas stores task information.

### Project Folder Structure

```text
TaskFlow/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── public/
│   └── package.json
├── screenshots/
│   ├── taskflow-18.png
│   └── taskflow-19.png
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/LahariReddyDasaraiahgari/taskflow-mern-student-manager.git
cd taskflow-mern-student-manager
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Do not upload your `.env` file or database credentials to GitHub.

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application:

`http://localhost:5173`

## REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Database Schema

The application uses a MongoDB collection named `tasks`.

Each task contains:

- `title` – Task title.
- `description` – Task description.
- `priority` – Low, Medium, or High.
- `status` – Pending or Completed.
- `dueDate` – Task deadline.
- `createdAt` – Task creation timestamp.
- `updatedAt` – Last update timestamp.

The Mongoose schema includes required title validation, length limits, priority and status restrictions, and automatic timestamps.

## Screenshots

### TaskFlow Application – Screenshot 1

![TaskFlow Screenshot 1](screenshots/taskflow-18.png)

### TaskFlow Application – Screenshot 2

![TaskFlow Screenshot 2](screenshots/taskflow-19.png)

## Testing and Error Handling

- Tested MongoDB Atlas connectivity.
- Tested task creation, retrieval, updating, and deletion.
- Checked task completion and dashboard functionality.
- Used error handling to investigate and resolve development issues.

## AI Development Experience – Code0

Code0 was installed as part of the development environment to explore AI-assisted software development.

The available usage limit was reached during setup, so extensive Code0-assisted development activities could not be completed.

The application was developed, tested, and debugged using Visual Studio Code, terminal commands, and independent code review.

## Future Improvements

- User authentication and authorization.
- Student-specific task management.
- Task reminders and notifications.
- Calendar-based task scheduling.
- Deployment for public access.

## Author

**Lahari Dasaraiahgari**

GitHub: [LahariReddyDasaraiahgari](https://github.com/LahariReddyDasaraiahgari)

Project Repository: [TaskFlow – Student Task Manager](https://github.com/LahariReddyDasaraiahgari/taskflow-mern-student-manager)

---

*TaskFlow – Organize your tasks. Manage your time. Stay productive.*
