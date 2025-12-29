const Customer = require('../models/Customer');

exports.getCustomers = async (req, res) => {
    try {
        const customers = await Customer.find();
        res.json(customers); // [cite: 61]
    } catch (err) {
        res.status(500).json({ error: "Server Error" });
    }
};

exports.createCustomer = async (req, res) => {
    const newCustomer = new Customer(req.body);
    await newCustomer.save();
    res.status(201).json(newCustomer);
};