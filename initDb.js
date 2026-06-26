const mysql = require('mysql2/promise');
const queries = require('./queries');
require('dotenv').config();

async function initializeDatabase() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || ''
        });

        console.log("Connected to MySQL server. Initializing database...");
        
        await connection.query(queries.CREATE_DB);
        await connection.query(queries.USE_DB);
        
        await connection.query(queries.CREATE_USERS_TABLE);
        await connection.query(queries.CREATE_PRODUCTS_TABLE);
        await connection.query(queries.CREATE_ORDERS_TABLE);
        await connection.query(queries.CREATE_ORDER_ITEMS_TABLE);
        
        console.log("Database and tables initialized successfully.");
        process.exit(0);
    } catch (err) {
        console.error("Error initializing database:", err);
        process.exit(1);
    }
}

initializeDatabase();
