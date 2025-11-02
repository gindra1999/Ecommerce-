// const express = require('express');
// const Order = require('../models/order'); // Adjust path as needed

// const router = express.Router();


// //get all orders
// router.get('/', async (req, res) => {
//     try {
//         const orders = await Order.find();
//         res.json(orders);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// });





// // Get order by ID
// router.get('/:orderId', async (req, res) => {
//     try {
//         const order = await Order.findById(req.params.orderId);
//         if (!order) return res.status(404).json({ message: 'Order not found' });
//         res.json(order);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// });

// // Update order by ID
// router.put('/:orderId', async (req, res) => {
//     const { status } = req.body;
//     try {
//         const order = await Order.findByIdAndUpdate(
//             req.params.orderId,
//             { status },
//             { new: true }
            
//         );
//         if (!order) return res.status(404).json({ message: 'Order not found' });
//         res.json(order);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// });

// module.exports = router;


















const express = require("express");
const router = express.Router();
const Order = require("../models/order");
const verifyToken= require("../config/middleware"); // auth middleware
const adminAuth = require("./config")

// 🛒 CREATE ORDER
router.post("/", verifyToken, async (req, res) => {
    console.log("Creating order for user ID:", req.user.id);
  try {
    const { items, address, paymentMethod, totalAmount } = req.body;

    // basic validation
    if (!items || items.length === 0) {
      return res.status(400).json({ msg: "No items in order" });
    }

    const newOrder = new Order({
      userId: req.user.id,
      items,
      address,
      paymentMethod,
      totalAmount,
      status: "Pending",
      createdAt: new Date(),
    });

    const savedOrder = await newOrder.save();
    res.status(201).json({ msg: "Order placed successfully", order: savedOrder });
  } catch (error) {
    console.error("Order create error:", error);
    res.status(500).json({ msg: "Server error" });
  }
});

// 👤 GET USER ORDERS
router.get("/my-orders", verifyToken, async (req, res) => {
    console.log("Fetching orders for user ID:", req.user.id);
  try {
    const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
    console.log("Orders found:", orders);
    res.json(orders);
  } catch (error) {
    console.error("Fetch user orders error:", error);
    res.status(500).json({ msg: "Server error" });
  }
});

// // 📦 GET ALL ORDERS (Admin)
router.get("/", adminAuth, async (req, res) => {
  try {
    const orders = await Order.find().populate("userId", "name email").sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error("Fetch all orders error:", error);
    res.status(500).json({ msg: "Server error" });
  }
});

// // 🔄 UPDATE ORDER STATUS (Admin)
// router.put("/:id/status", adminAuth, async (req, res) => {
//   try {
//     const { status } = req.body;

//     const updatedOrder = await Order.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true }
//     );

//     if (!updatedOrder) return res.status(404).json({ msg: "Order not found" });

//     res.json({ msg: "Status updated successfully", order: updatedOrder });
//   } catch (error) {
//     console.error("Update status error:", error);
//     res.status(500).json({ msg: "Server error" });
//   }
// });

// // ❌ DELETE ORDER (Admin)
// router.delete("/:id", adminAuth, async (req, res) => {
//   try {
//     const deleted = await Order.findByIdAndDelete(req.params.id);
//     if (!deleted) return res.status(404).json({ msg: "Order not found" });
//     res.json({ msg: "Order deleted successfully" });
//   } catch (error) {
//     console.error("Delete order error:", error);
//     res.status(500).json({ msg: "Server error" });
//   }
// });

module.exports = router;
