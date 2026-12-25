
const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT) || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

// Enable SSL only when a CA certificate is provided.
if (process.env.DB_SSL_CA) {
    dbConfig.ssl = {
        ca: process.env.DB_SSL_CA,
        rejectUnauthorized: true
    };
}

const db = mysql.createPool(dbConfig);

async function testConnection() {
    try {
        const connection = await db.getConnection();

        console.log('MySQL Database Connected Successfully!');

        connection.release();
    } catch (error) {
        console.error('MySQL Connection Failed:', error.message);
        process.exit(1);
    }
}

module.exports = { db, testConnection };
