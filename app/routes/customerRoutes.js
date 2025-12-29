const express = require('express');
const router = express.Router();
const { getCustomers, createCustomer } = require('../controllers/customerController');

router.get('/', getCustomers); // GET /api/customers
router.post('/', createCustomer);

module.exports = router;