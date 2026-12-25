
const swaggerJsDoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Task Management API',
            version: '1.0.0',
            description: 'A RESTful API for creating, viewing, updating, and deleting tasks.'
        },
        
servers: [
    {
        url: 'https://task-management-api-gzcx.onrender.com',
        description: 'Render Production Server'
    },
    {
        url: 'http://localhost:3000',
        description: 'Local Development Server'
    }
]
    },
    apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsDoc(options);

module.exports = swaggerSpec;
