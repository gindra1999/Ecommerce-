const express = require("express");
const Cart = require("./models/cart"); // corrected path
const router = express.Router();

// Get cart by userId
router.get("/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    res.json(cart || { userId: req.params.userId, items: [] });
  } catch (err) {
    res.status(500).json({ message: "Error fetching cart", error: err });
  }
});

router.post("/:userId", async (req, res) => {
  try {
    const { item, quantity } = req.body;
    const { userId } = req.params;

    if (!item || !item.id) {
      return res.status(400).json({ error: "Product data is required" });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    const existingItem = cart.items.find(p => p.productId === item.id);

    if (existingItem) {
      existingItem.quantity += quantity || 1;
    } else {
      cart.items.push({
        productId: item.id,
        title: item.title,
        price: item.price,
        description: item.description,
        category: item.category,
        images: item.images || [],   // ✅ save images
        quantity: quantity || 1,
      });
    }

    await cart.save();
    res.status(200).json(cart);
  } catch (err) {
    console.error("Cart error:", err);
    res.status(500).json({ error: "Server error while adding to cart" });
  }
});


// Remove item from cart
// Remove item from cart
router.delete("/:userId/:itemId", async (req, res) => {
  try {
    const { userId, itemId } = req.params;
    const cart = await Cart.findOne({ userId });

    if (!cart) return res.status(404).json({ message: "Cart not found" });

    // filter by productId (NOT i.id)
    cart.items = cart.items.filter((i) => i.productId.toString() !== itemId.toString());

    await cart.save();

    res.json({ items: cart.items }); // ✅ return updated items array
  } catch (err) {
    console.error("Error removing item:", err);
    res.status(500).json({ message: "Error removing item", error: err });
  }
});


// Clear cart after order
router.delete("/:userId", async (req, res) => {
  try {
    await Cart.findOneAndDelete({ userId: req.params.userId });
    res.json({ message: "Cart cleared" });
  } catch (err) {
    res.status(500).json({ message: "Error clearing cart", error: err });
  }
});

module.exports = router;
