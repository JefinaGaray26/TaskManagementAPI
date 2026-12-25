# Task Management API

A RESTful API for managing tasks and assignments using Node.js, Express.js, and MySQL.

## 1. Project Description

The Task Management API allows users to create, retrieve, update, and delete task records through RESTful API endpoints.

Each task contains a title, description, status, priority, and due date.

## 2. Technologies Used

- Node.js
- Express.js
- MySQL
- TiDB Cloud – Cloud-hosted MySQL-compatible database
- mysql2 – Database connection
- Jest – Automated testing
- Supertest – API integration testing
- Swagger UI – API documentation
- GitHub Actions – Continuous Integration (CI)
- Render – API hosting and automatic deployment
- Postman – API testing

## 3. Features

- Create a new task
- Retrieve all tasks
- Retrieve a task by ID
- Update an existing task
- Delete a task
- API documentation using Swagger UI
- Automated unit and integration tests
- Automated testing through GitHub Actions
- Cloud deployment through Render

## 4. Live Deployment

**Live API:**  
https://task-management-api-gzcx.onrender.com

**Swagger Documentation:**  
https://task-management-api-gzcx.onrender.com/api-docs

The API is hosted on Render and uses TiDB Cloud as its database.

## 5. Project Structure

```text
TaskManagementAPI/
├── .github/
│   └── workflows/
│       └── ci.yml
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
│   ├── app.test.js
│   ├── taskController.test.js
│   └── setup.sql
├── .env.example
├── .gitignore
├── package.json
└── package-lock.json
```

## 6. Installation and Setup

### Prerequisites

- Node.js
- npm
- MySQL or TiDB Cloud
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/JefinaGaray26/TaskManagementAPI.git
```

### Step 2: Navigate to the project folder

```bash
cd TaskManagementAPI
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Configure environment variables

Create a `.env` file in the root directory using `.env.example` as a reference.

Configure the database connection:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=task_management_db
DB_PORT=3306
PORT=3000
```

For TiDB Cloud deployment, configure the corresponding database credentials and SSL certificate through Render Environment Variables.

Never commit your actual `.env` file or database credentials.

### Step 5: Create the database

Create the `task_management_db` database and the `tasks` table using the SQL instructions in the User Guide.

### Step 6: Start the development server

```bash
npm run dev
```

The local API runs at:

```text
http://localhost:3000
```

## 7. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/tasks` | Create a task |
| GET | `/api/v1/tasks` | Retrieve all tasks |
| GET | `/api/v1/tasks/:id` | Retrieve a task by ID |
| PUT | `/api/v1/tasks/:id` | Update a task |
| DELETE | `/api/v1/tasks/:id` | Delete a task |

## 8. API Documentation

Swagger UI provides interactive documentation for all API endpoints.

**Local:** `http://localhost:3000/api-docs`

**Production:** https://task-management-api-gzcx.onrender.com/api-docs

## 9. Automated Testing

Run the test suite locally:

```bash
npm test
```

The project includes 14 automated tests:

- 5 API integration tests
- 9 task controller unit tests

The tests use Jest and Supertest.

## 10. Continuous Integration (CI)

The project uses GitHub Actions to automatically validate code changes.

Workflow configuration:

```text
.github/workflows/ci.yml
```

### CI Triggers

The workflow runs automatically when:

- Code is pushed to the `main` branch.
- A pull request targets the `main` branch.

### CI Pipeline Process

1. GitHub Actions checks out the repository.
2. Node.js is configured.
3. Dependencies are installed using `npm ci`.
4. A MySQL test database service is started.
5. The test database table is created using `tests/setup.sql`.
6. Automated tests are executed using `npm test`.

If the tests fail, the workflow reports a failed CI run.

### Manually Rerunning the Workflow

1. Open the GitHub repository.
2. Select the **Actions** tab.
3. Open the **Task Management API CI** workflow.
4. Select a previous workflow run.
5. Click **Re-run jobs** or **Re-run all jobs**.

## 11. Continuous Deployment (CD)

The API is hosted on Render and connected to the GitHub repository.

### Deployment Configuration

- Hosting platform: Render
- Repository: `JefinaGaray26/TaskManagementAPI`
- Branch: `main`
- Build command: `npm install`
- Start command: `npm run start`
- Database: TiDB Cloud

### Automatic Deployment Process

1. Code changes are committed locally.
2. Changes are pushed to GitHub's `main` branch.
3. Render detects the new commit through its GitHub integration.
4. Render installs the dependencies.
5. Render starts the API using `npm run start`.
6. The deployment logs show whether the service starts successfully.

**Note:** Render's automatic deployment is currently triggered by GitHub pushes independently of the GitHub Actions test result.

## 12. User Guide

For detailed setup instructions, database structure, API usage, and design decisions, see:

`src/docs/USER-GUIDE.md`

## 13. Author

Jefina Garay

## 14. License

This project is developed for academic purposes.