module.exports = {
    // Database and tables creation
    CREATE_DB: `CREATE DATABASE IF NOT EXISTS ecommerce;`,
    USE_DB: `USE ecommerce;`,
    CREATE_USERS_TABLE: `
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(100) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            role ENUM('user', 'admin') DEFAULT 'user',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `,
    CREATE_PRODUCTS_TABLE: `
        CREATE TABLE IF NOT EXISTS products (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            description TEXT,
            price DECIMAL(10, 2) NOT NULL,
            image_url VARCHAR(255),
            stock INT DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `,
    CREATE_ORDERS_TABLE: `
        CREATE TABLE IF NOT EXISTS orders (
            id INT AUTO_INCREMENT PRIMARY KEY,
            user_id INT NOT NULL,
            total_price DECIMAL(10, 2) NOT NULL,
            status ENUM('pending', 'completed', 'shipped', 'cancelled') DEFAULT 'pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        );
    `,
    CREATE_ORDER_ITEMS_TABLE: `
        CREATE TABLE IF NOT EXISTS order_items (
            id INT AUTO_INCREMENT PRIMARY KEY,
            order_id INT NOT NULL,
            product_id INT NOT NULL,
            quantity INT NOT NULL,
            price DECIMAL(10, 2) NOT NULL,
            FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
            FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
        );
    `,

    // User Queries
    FIND_USER_BY_EMAIL: `SELECT * FROM users WHERE email = ?`,
    CREATE_USER: `INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`,
    FIND_USER_BY_ID: `SELECT id, name, email, role, created_at FROM users WHERE id = ?`,

    // Product Queries
    GET_ALL_PRODUCTS: `SELECT * FROM products ORDER BY created_at DESC`,
    GET_PRODUCT_BY_ID: `SELECT * FROM products WHERE id = ?`,
    CREATE_PRODUCT: `INSERT INTO products (name, description, price, image_url, stock) VALUES (?, ?, ?, ?, ?)`,
    UPDATE_PRODUCT_STOCK: `UPDATE products SET stock = stock - ? WHERE id = ?`,

    // Order Queries
    CREATE_ORDER: `INSERT INTO orders (user_id, total_price, status) VALUES (?, ?, 'pending')`,
    CREATE_ORDER_ITEM: `INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)`,
    GET_USER_ORDERS: `SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC`,
    GET_ORDER_DETAILS: `
        SELECT oi.*, p.name, p.image_url 
        FROM order_items oi
        JOIN products p ON oi.product_id = p.id
        WHERE oi.order_id = ?
    `,
    GET_ALL_ORDERS: `
        SELECT o.*, u.name as user_name, u.email as user_email 
        FROM orders o 
        JOIN users u ON o.user_id = u.id 
        ORDER BY o.created_at DESC
    `,
    UPDATE_ORDER_STATUS: `UPDATE orders SET status = ? WHERE id = ?`
};
