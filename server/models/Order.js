const db = require('../config/db');

const Order = {
    async getAll({ status, search } = {}) {
        let query = `
            SELECT o.*, c.name AS customer_name, c.phone AS customer_phone
            FROM orders o
            JOIN customers c ON o.customer_id = c.id
        `;
        const params = [];
        const conditions = [];

        if (status && status !== 'All') {
            conditions.push('o.status = ?');
            params.push(status);
        }
        if (search) {
            conditions.push('(o.order_id LIKE ? OR c.name LIKE ?)');
            params.push(`%${search}%`, `%${search}%`);
        }
        if (conditions.length) query += ' WHERE ' + conditions.join(' AND ');
        query += ' ORDER BY o.created_at DESC';

        const [rows] = await db.query(query, params);
        return rows;
    },

    async getById(id) {
        const [rows] = await db.query(
            `SELECT o.*, c.name AS customer_name, c.phone AS customer_phone, c.email AS customer_email, c.address AS customer_address
             FROM orders o JOIN customers c ON o.customer_id = c.id WHERE o.id = ?`,
            [id]
        );
        return rows[0];
    },

    async create(data) {
        const { order_id, customer_id, service_type, weight, cost, due_time, notes } = data;
        const [result] = await db.query(
            'INSERT INTO orders (order_id, customer_id, service_type, weight, cost, due_time, notes) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [order_id, customer_id, service_type, weight, cost, due_time || null, notes || null]
        );
        return result;
    },

    async updateStatus(id, status) {
        const [result] = await db.query('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
        return result;
    },

    async delete(id) {
        const [result] = await db.query('DELETE FROM orders WHERE id = ?', [id]);
        return result;
    },

    async getDashboardStats() {
        const today = new Date().toISOString().slice(0, 10);
        const [[revenue]] = await db.query(
            `SELECT COALESCE(SUM(cost), 0) AS daily_revenue FROM orders WHERE DATE(created_at) = ? AND status != 'Cancelled'`,
            [today]
        );
        const [[pending]] = await db.query(`SELECT COUNT(*) AS count FROM orders WHERE status = 'Pending'`);
        const [[inMachines]] = await db.query(`SELECT COUNT(*) AS count FROM orders WHERE status IN ('Washing', 'Drying')`);
        const [[totalActive]] = await db.query(`SELECT COUNT(*) AS count FROM orders WHERE status NOT IN ('Completed', 'Cancelled')`);
        const [[ready]] = await db.query(`SELECT COUNT(*) AS count FROM orders WHERE status = 'Ready'`);

        return {
            daily_revenue: revenue.daily_revenue,
            pending_pickup: pending.count,
            in_machines: inMachines.count,
            total_active: totalActive.count,
            ready_for_pickup: ready.count,
        };
    },
};

module.exports = Order;
