const Order = require('../models/Order');

const generateOrderId = () => '#LX-' + Math.floor(100 + Math.random() * 900);

exports.getAll = async (req, res, next) => {
    try {
        const orders = await Order.getAll(req.query);
        res.json({ success: true, data: orders });
    } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
    try {
        const order = await Order.getById(req.params.id);
        if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
        res.json({ success: true, data: order });
    } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
    try {
        const { customer_id, service_type, weight, due_time, notes } = req.body;
        if (!customer_id || !weight) {
            return res.status(400).json({ success: false, message: 'customer_id and weight are required' });
        }
        const PRICE_PER_KG = { 'Wash & Fold': 35, 'Wash & Iron': 45, 'Dry Clean': 60, 'Express': 70 };
        const cost = (parseFloat(weight) * (PRICE_PER_KG[service_type] || 35)).toFixed(2);
        const order_id = generateOrderId();
        await Order.create({ order_id, customer_id, service_type, weight, cost, due_time, notes });
        res.status(201).json({ success: true, message: 'Order created', data: { order_id, cost } });
    } catch (err) { next(err); }
};

exports.updateStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        const validStatuses = ['Pending', 'Washing', 'Drying', 'Ready', 'Completed', 'Cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ success: false, message: 'Invalid status' });
        }
        const result = await Order.updateStatus(req.params.id, status);
        if (result.affectedRows === 0) return res.status(404).json({ success: false, message: 'Order not found' });
        res.json({ success: true, message: 'Status updated' });
    } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
    try {
        const result = await Order.delete(req.params.id);
        if (result.affectedRows === 0) return res.status(404).json({ success: false, message: 'Order not found' });
        res.json({ success: true, message: 'Order deleted' });
    } catch (err) { next(err); }
};

exports.getDashboardStats = async (req, res, next) => {
    try {
        const stats = await Order.getDashboardStats();
        res.json({ success: true, data: stats });
    } catch (err) { next(err); }
};
