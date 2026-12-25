
const request = require('supertest');
const app = require('../src/app');
const { db } = require('../src/config/db');

describe('Task Management API - Automated Tests', () => {

    test('GET / should return API running message', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe(
            'Task Management API is running!'
        );
    });

    test('GET / should return JSON response', async () => {
        const response = await request(app).get('/');

        expect(response.headers['content-type']).toMatch(/json/);
    });

    test('GET /unknown should return 404', async () => {
        const response = await request(app).get('/unknown');

        expect(response.statusCode).toBe(404);
    });

    test('GET /api/v1/tasks should return a response', async () => {
        const response = await request(app).get('/api/v1/tasks');

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(Array.isArray(response.body.data)).toBe(true);
    });

    test('GET /api/v1/tasks/invalid should not return 200', async () => {
        const response = await request(app).get('/api/v1/tasks/invalid');

        expect(response.statusCode).not.toBe(200);
    });

    afterAll(async () => {
        await db.end();
    });

});
