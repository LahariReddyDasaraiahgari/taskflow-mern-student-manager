\# TaskFlow – Student Task Manager



TaskFlow is a full-stack MERN application designed to help students organize and manage their daily tasks.



\## Technologies Used

\- MongoDB – Database

\- Express.js – Backend framework

\- React.js – Frontend library

\- Node.js – Runtime environment

\- Axios – API communication

\- Lucide React – Icons



\## Features

\- Add new tasks

\- View all tasks

\- Edit existing tasks

\- Mark tasks as completed

\- Delete tasks

\- Search tasks

\- Filter tasks by status

\- Set task priority

\- Add due dates



\## Project Structure

\- `backend/` – Express API, MongoDB model and routes

\- `frontend/` – React user interface



\## Installation and Setup



\### 1. Clone the repository

```bash

git clone https://github.com/LahariReddyDasaraiahgari/taskflow-mern-student-manager.git

cd taskflow-mern-student-manager

```



\### 2. Backend setup

```bash

cd backend

npm install

```



Create a `.env` file inside the backend folder:



```env

MONGO\_URI=your\_mongodb\_connection\_string

```



Start the backend:



```bash

npm run dev

```



\### 3. Frontend setup



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



Open the local URL displayed by Vite.



\## API Endpoints



| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/tasks` | Get all tasks |

| GET | `/api/tasks/:id` | Get one task |

| POST | `/api/tasks` | Create a task |

| PUT | `/api/tasks/:id` | Update a task |

| DELETE | `/api/tasks/:id` | Delete a task |



\## Author

Lahari Dasaraiahgari

