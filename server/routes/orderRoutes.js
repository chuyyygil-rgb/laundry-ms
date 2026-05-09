const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/orderController');

router.get('/stats', ctrl.getDashboardStats);
router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.post('/', ctrl.create);
router.patch('/:id/status', ctrl.updateStatus);
router.delete('/:id', ctrl.remove);

module.exports = router;
