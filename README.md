# Task Management API

A RESTful API for Managing Tasks and Assignments using Node.js, Express, and MySQL.

## Project Description

The Task Management API is designed to manage tasks and assignments. It allows users to create, retrieve, update, and delete task records through RESTful API endpoints.

Each task contains a title, description, status, priority, and due date.

## Technologies Used

- Node.js
- Express.js
- MySQL
- mysql2
- Jest
- Supertest
- Swagger UI
- Postman

## Features

- Create a new task
- Retrieve all tasks
- Retrieve a task by ID
- Update an existing task
- Delete a task
- API documentation using Swagger
- Automated API testing

## Project Structure

```text
TaskManagementAPI/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── docs/
│   │   ├── USER-GUIDE.md
│   │   └── swagger.js
│   ├── app.js
│   └── server.js
├── tests/
│   └── app.test.js
├── .gitignore
├── package.json
└── package-lock.json
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/JefinaGaray26/TaskManagementAPI.git
```

2. Navigate to the project folder:

```bash
cd TaskManagementAPI
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=task_management_db
DB_PORT=3306
PORT=3000
```

5. Create the MySQL database and `tasks` table using the SQL instructions in the User Guide.

6. Start the development server:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/tasks` | Create a task |
| GET | `/api/v1/tasks` | Get all tasks |
| GET | `/api/v1/tasks/:id` | Get a task by ID |
| PUT | `/api/v1/tasks/:id` | Update a task |
| DELETE | `/api/v1/tasks/:id` | Delete a task |

## API Documentation

Swagger UI is available at:

`http://localhost:3000/api-docs`

# Task Management API

A RESTful API for Managing Tasks and Assignments using Node.js, Express, and MySQL.

## Project Description

The Task Management API is designed to manage tasks and assignments. It allows users to create, retrieve, update, and delete task records through RESTful API endpoints.

Each task contains a title, description, status, priority, and due date.

## Technologies Used

- Node.js
- Express.js
- MySQL
- mysql2
- Jest
- Supertest
- Swagger UI
- Postman

## Features

- Create a new task
- Retrieve all tasks
- Retrieve a task by ID
- Update an existing task
- Delete a task
- API documentation using Swagger
- Automated API testing

## Project Structure

```text
TaskManagementAPI/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── docs/
│   │   ├── USER-GUIDE.md
│   │   └── swagger.js
│   ├── app.js
│   └── server.js
├── tests/
│   └── app.test.js
├── .gitignore
├── package.json
└── package-lock.json
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/JefinaGaray26/TaskManagementAPI.git
```

2. Navigate to the project folder:

```bash
cd TaskManagementAPI
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=task_management_db
DB_PORT=3306
PORT=3000
```

5. Create the MySQL database and `tasks` table using the SQL instructions in the User Guide.

6. Start the development server:

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/tasks` | Create a task |
| GET | `/api/v1/tasks` | Get all tasks |
| GET | `/api/v1/tasks/:id` | Get a task by ID |
| PUT | `/api/v1/tasks/:id` | Update a task |
| DELETE | `/api/v1/tasks/:id` | Delete a task |

## API Documentation

Swagger UI is available at:

`http://localhost:3000/api-docs`

## ## Running Automated Tests

This project uses Jest and Supertest for automated testing.

Run all tests using:

```bash
npm test
```

### Test Coverage

The project includes 10 automated tests:

- 5 API integration tests using Supertest.
- 5 Task Controller unit tests using Jest mocks.

All 10 tests passed successfully during testing.

### Test Files

- `tests/app.test.js` – API integration tests.
- `tests/taskController.test.js` – Task Controller unit tests.

## User Guide

For detailed setup instructions, database structure, API usage, and design decisions, see:

`src/docs/USER-GUIDE.md`

## Author

Jefina Garay

## License

This project is developed for academic purposes.

## User Guide

For detailed setup instructions, database structure, API usage, and design decisions, see:

`src/docs/USER-GUIDE.md`

## Author

Jefina Garay

## License

This project is developed for academic purposes.