const Customer = require('../models/Customer');

exports.getAll = async (req, res, next) => {
    try {
        const customers = await Customer.getAll(req.query.search);
        res.json({ success: true, data: customers });
    } catch (err) { next(err); }
};

exports.getById = async (req, res, next) => {
    try {
        const customer = await Customer.getById(req.params.id);
        if (!customer) return res.status(404).json({ success: false, message: 'Customer not found' });
        res.json({ success: true, data: customer });
    } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
    try {
        const { name, phone } = req.body;
        if (!name || !phone) return res.status(400).json({ success: false, message: 'name and phone are required' });
        const result = await Customer.create(req.body);
        res.status(201).json({ success: true, message: 'Customer created', data: { id: result.insertId } });
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ success: false, message: 'Phone number already exists' });
        next(err);
    }
};

exports.update = async (req, res, next) => {
    try {
        const result = await Customer.update(req.params.id, req.body);
        if (result.affectedRows === 0) return res.status(404).json({ success: false, message: 'Customer not found' });
        res.json({ success: true, message: 'Customer updated' });
    } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
    try {
        const result = await Customer.delete(req.params.id);
        if (result.affectedRows === 0) return res.status(404).json({ success: false, message: 'Customer not found' });
        res.json({ success: true, message: 'Customer deleted' });
    } catch (err) { next(err); }
};
