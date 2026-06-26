const express = require('express');
const pool = require('../db');
const queries = require('../queries');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

// @route   POST /api/orders
// @desc    Create new order
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const { orderItems, totalPrice } = req.body;

        if (!orderItems || orderItems.length === 0) {
            return res.status(400).json({ message: 'No order items' });
        }

        // Start transaction
        const connection = await pool.getConnection();
        await connection.beginTransaction();

        try {
            const [orderResult] = await connection.query(queries.CREATE_ORDER, [req.user.id, totalPrice]);
            const orderId = orderResult.insertId;

            for (let item of orderItems) {
                await connection.query(queries.CREATE_ORDER_ITEM, [orderId, item.product_id, item.quantity, item.price]);
                await connection.query(queries.UPDATE_PRODUCT_STOCK, [item.quantity, item.product_id]);
            }

            await connection.commit();
            res.status(201).json({ id: orderId, message: 'Order created successfully' });
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   GET /api/orders/myorders
// @desc    Get logged in user orders
// @access  Private
router.get('/myorders', protect, async (req, res) => {
    try {
        const [orders] = await pool.query(queries.GET_USER_ORDERS, [req.user.id]);
        
        // Fetch items for each order
        for (let order of orders) {
            const [items] = await pool.query(queries.GET_ORDER_DETAILS, [order.id]);
            order.orderItems = items;
        }

        res.json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   GET /api/orders
// @desc    Get all orders
// @access  Private/Admin
router.get('/', protect, admin, async (req, res) => {
    try {
        const [orders] = await pool.query(queries.GET_ALL_ORDERS);
        res.json(orders);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status
// @access  Private/Admin
router.put('/:id/status', protect, admin, async (req, res) => {
    try {
        const { status } = req.body;
        await pool.query(queries.UPDATE_ORDER_STATUS, [status, req.params.id]);
        res.json({ message: 'Order status updated' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
