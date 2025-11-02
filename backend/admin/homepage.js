const express = require('express');

const router = express.Router();

// Admin homepage route
router.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Admin Homepage!' });
});

module.exports = router;