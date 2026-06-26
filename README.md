# AeroStore E-Commerce Application

A complex full-stack web application built with React, Vite, Node.js, Express, and MySQL.

## Features

- **Dynamic Frontend**: Modern, aesthetic UI with dark mode, glassmorphism, and responsive design.
- **Product Catalog**: View products dynamically fetched from the database.
- **Shopping Cart**: Add, remove items, and calculate totals.
- **Checkout functionality**: Place orders seamlessly.
- **User Authentication**: Login, registration, and JWT token-based authentication.
- **Role-based Access**: Differentiated access for `user` and `admin` roles.
- **Robust Backend API**: Full suite of REST APIs.
- **MySQL Database**: Separate query module `queries.js` for clean database interaction.

## Prerequisites

- Node.js installed
- MySQL Server installed and running

## Setup Instructions

### 1. Database Configuration
1. Ensure your MySQL server is running locally.
2. Edit `backend/.env` to configure your MySQL credentials (`DB_USER`, `DB_PASSWORD`). The defaults assume `root` with no password.

### 2. Initialize Database
Navigate to the `backend` folder and run the initialization script to automatically create the database schema and tables.
```bash
cd backend
node initDb.js
```

### 3. Run the Backend Server
```bash
cd backend
node server.js
```

### 4. Run the Frontend App
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```

### 5. Access the App
Open your browser and navigate to the local URL provided by Vite (usually `http://localhost:5173`).

### Dummy Data
To add products to your store, you can register a new user, update their role to `admin` directly in the database, and use an API client like Postman to hit the `POST /api/products` endpoint, or simply insert directly into your MySQL database:
```sql
USE ecommerce;
INSERT INTO products (name, description, price, image_url, stock) VALUES 
('Quantum Headphones', 'High-fidelity noise cancelling headphones.', 199.99, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e', 50),
('Aero Smartwatch', 'Next-gen smartwatch with health tracking.', 249.50, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30', 30);
```
