

// routes/orders.js

const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

// Suppose your Order model is imported

const Order = require("../models/Order.js");

// (Optional) If you have auth or admin middleware

// POST /orders
router.post('/', async (req, res) => {
  try {
    const {
      amount,
      currency,        // optional – you can default it
      paymentMethod,   // optional
      customer,         // expect { name, email, phone }
      paymentId,        // optional
      orderId           // optional
    } = req.body;

    // Basic validation
    if (!amount) {
      return res.status(400).json({ message: 'Amount is required' });
    }
    if (!customer || !customer.name || !customer.email) {
      return res.status(400).json({ message: 'Customer name and email are required' });
    }
    // You may add more validation: format of email, phone, amount positive, etc.

    const order = new Order({
      amount,
      currency: currency || 'INR',
      paymentMethod: paymentMethod || 'UPI',
      customer: {
        name: customer.name,
        email: customer.email,
        phone: customer.phone || null
      },
      paymentId: paymentId || null,
      orderId: orderId || null,
      // status and createdAt use default
    });

    const savedOrder = await order.save();

    return res.status(201).json({
      success: true,
      order: savedOrder
    });
  } catch (err) {
    console.error('Error creating order:', err);
    return res.status(500).json({ message: 'Server error' });
  }
});



router.get('/', async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  }
  catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:orderId', async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  }
  catch (err) {
    res.status(500).json({ message: err.message });
  }

});

//update order status
router.put('/:orderId/status', async (req, res) => {
  const { status } = req.body;
  try {

    const order = await Order.findByIdAndUpdate(
      req.params.orderId,
      { status },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


module.exports = router;
