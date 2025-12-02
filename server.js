const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root', // <--- PON TU CONTRASEÑA DE MYSQL AQUÍ
    database: 'elf_makeup'
});

db.connect(err => {
    if (err) {
        console.error('Error connecting to database:', err);
        return;
    }
    console.log('Connected to MySQL database');
});

// --- Functional Requirement 4: API Services (GET & POST) ---

// 1. GET Categories (For List 2)
app.get('/api/categories', (req, res) => {
    const sql = 'SELECT * FROM categories';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// 2. GET Products (For List 1)
app.get('/api/products', (req, res) => {
    const sql = 'SELECT * FROM products';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// 3. POST Product (For Form 1)
app.post('/api/products', (req, res) => {
    const { name, price, image_url, category_id } = req.body;
    // Strict validation: check all fields
    if (!name || !price || !category_id) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    const sql = 'INSERT INTO products (name, price, image_url, category_id) VALUES (?, ?, ?, ?)';
    db.query(sql, [name, price, image_url, category_id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Product created', id: result.insertId });
    });
});

// 4. POST Order (For Form 2)
app.post('/api/orders', (req, res) => {
    const { customer_name, email, product_id, quantity } = req.body;
    // Strict validation
    if (!customer_name || !email || !product_id || !quantity) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    const sql = 'INSERT INTO orders (customer_name, email, product_id, quantity) VALUES (?, ?, ?, ?)';
    db.query(sql, [customer_name, email, product_id, quantity], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: 'Order created', id: result.insertId });
    });
});

// Start Server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
