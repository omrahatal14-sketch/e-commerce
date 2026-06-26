const express = require('express');
const pool = require('../db');
const queries = require('../queries');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

// @route   GET /api/products
// @desc    Fetch all products
// @access  Public
router.get('/', async (req, res) => {
    try {
        const [products] = await pool.query(queries.GET_ALL_PRODUCTS);
        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   GET /api/products/:id
// @desc    Fetch single product
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const [products] = await pool.query(queries.GET_PRODUCT_BY_ID, [req.params.id]);
        if (products.length > 0) {
            res.json(products[0]);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   POST /api/products
// @desc    Create a product
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
    try {
        const { name, description, price, image_url, stock } = req.body;
        
        const [result] = await pool.query(queries.CREATE_PRODUCT, [
            name,
            description,
            price,
            image_url || 'https://via.placeholder.com/150',
            stock || 0
        ]);

        res.status(201).json({
            id: result.insertId,
            name,
            description,
            price,
            image_url,
            stock
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
