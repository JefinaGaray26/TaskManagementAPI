# Task Management API

A RESTful API for Managing Tasks and Assignments.

## Project Description

The Task Management API is a backend application designed to manage tasks and assignments. It allows users to create, retrieve, update, and delete task records using RESTful API endpoints.

Each task contains a title, description, status, priority, and due date.

## Technology Stack

- Node.js
- Express.js
- MySQL
- mysql2
- Postman
- Swagger UI
- Jest
- Supertest

## Features

- Create a new task.
- Retrieve all tasks.
- Retrieve a task by ID.
- Update an existing task.
- Delete a task.
- Store task records in a MySQL database.
- Interactive API documentation using Swagger UI.
- Automated API testing using Jest and Supertest.

## Project Structure

```text
TaskManagementAPI/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── docs/
│   │   └── swagger.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── app.js
│   └── server.js
├── tests/
│   └── app.test.js
├── docs/
│   └── USER-GUIDE.md
├── .env
├── .gitignore
├── package.json
└── package-lock.json
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MySQL Server
- MySQL Workbench

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD
DB_NAME=task_management_db
DB_PORT=3306
PORT=3000
```

Replace `YOUR_MYSQL_PASSWORD` with your own MySQL password.

### 3. Set Up the Database

Create a database named `task_management_db` and a table named `tasks` using the SQL structure provided in the project documentation.

### 4. Start the Server

```bash
npm run dev
```

The API will run at:

`http://localhost:3000`

## API Endpoints

Base URL: `http://localhost:3000/api/v1/tasks`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/tasks` | Create a task |
| GET | `/api/v1/tasks` | Get all tasks |
| GET | `/api/v1/tasks/:id` | Get a task by ID |
| PUT | `/api/v1/tasks/:id` | Update a task |
| DELETE | `/api/v1/tasks/:id` | Delete a task |

## API Documentation

Interactive Swagger documentation is available at:

`http://localhost:3000/api-docs`

## Testing

Run automated API tests using:

```bash
npm test
```

The current test suite contains five passing automated API tests using Jest and Supertest.

API endpoints were also tested manually using Postman.

## Documentation

Additional project documentation is available in the `docs` folder:

- `USER-GUIDE.md` – Installation, architecture, database structure, API usage, and testing instructions.

## Security

Environment variables containing database credentials are stored in `.env`. The `.gitignore` file excludes `.env` and `node_modules/` from Git tracking.

## Author

Jefina A. Garay

## License

ISC