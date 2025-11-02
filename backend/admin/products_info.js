const express = require('express');

const router = express.Router();

// Mock database (replace with real DB in production)
let products = [];

// Add new product
router.post('/products', (req, res) => {
    const { name, price, description } = req.body;
    const id = Date.now().toString();
    const newProduct = { id, name, price, description };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

// Update product
router.put('/products/:id', (req, res) => {
    const { id } = req.params;
    const { name, price, description, category } = req.body;
    const product = products.find(p => p.id === id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    product.name = name ?? product.name;
    product.price = price ?? product.price;
    product.description = description ?? product.description;
    product.category = category ?? product.category;
    res.json(product);
});

// Remove product
router.delete('/products/:id', (req, res) => {
    const { id } = req.params;
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return res.status(404).json({ error: 'Product not found' });
    products.splice(index, 1);
    res.json({ message: 'Product removed' });
});

// Get all products
router.get('/products', (req, res) => {
    res.json(products);
});

module.exports = router; 