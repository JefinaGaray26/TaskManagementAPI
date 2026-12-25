
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./docs/swagger');

const app = express();

app.use(cors());
app.use(express.json());

// API Home Route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Task Management API is running!'
    });
});

// Swagger API Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Task Routes
const taskRoutes = require('./routes/taskRoutes');
app.use('/api/v1/tasks', taskRoutes);

module.exports = app;