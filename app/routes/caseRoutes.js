const express = require('express');
const router = express.Router();
const Case = require('../models/Case');

// GET /api/cases - List all cases 
router.get('/', async (req, res) => {
    try {
        const cases = await Case.find().populate('customer_id');
        res.status(200).json(cases);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST /api/cases - Create a new case 
router.post('/', async (req, res) => {
    const newCase = new Case(req.body);
    try {
        const savedCase = await newCase.save();
        res.status(201).json(savedCase);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;