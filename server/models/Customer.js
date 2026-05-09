const db = require('../config/db');

const Customer = {
    async getAll(search = '') {
        let query = 'SELECT * FROM customers';
        const params = [];
        if (search) {
            query += ' WHERE name LIKE ? OR phone LIKE ? OR email LIKE ?';
            params.push(`%${search}%`, `%${search}%`, `%${search}%`);
        }
        query += ' ORDER BY created_at DESC';
        const [rows] = await db.query(query, params);
        return rows;
    },

    async getById(id) {
        const [rows] = await db.query('SELECT * FROM customers WHERE id = ?', [id]);
        return rows[0];
    },

    async create(data) {
        const { name, phone, email, address } = data;
        const [result] = await db.query(
            'INSERT INTO customers (name, phone, email, address) VALUES (?, ?, ?, ?)',
            [name, phone, email || null, address || null]
        );
        return result;
    },

    async update(id, data) {
        const { name, phone, email, address } = data;
        const [result] = await db.query(
            'UPDATE customers SET name = ?, phone = ?, email = ?, address = ? WHERE id = ?',
            [name, phone, email || null, address || null, id]
        );
        return result;
    },

    async delete(id) {
        const [result] = await db.query('DELETE FROM customers WHERE id = ?', [id]);
        return result;
    },
};

module.exports = Customer;
