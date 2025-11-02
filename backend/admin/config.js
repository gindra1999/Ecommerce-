const express = require('express');
const router = express.Router();
const jwt = require("jsonwebtoken");
const dotenv = require('dotenv');
dotenv.config();

// 🛡️ Admin Token Middleware
function adminAuth(req, res, next) {
  console.log("Admin auth middleware triggered");
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token) return res.status(403).json({ msg: "No token provided" });

  jwt.verify(token, process.env.JWT_SECRET || "indra", (err, decoded) => {
    if (err) return res.status(401).json({ msg: "Unauthorized" });

    // ✅ Check if role is admin
    if (decoded.role !== "admin") {
      return res.status(403).json({ msg: "Access denied! Not an admin" });
    }

    // ✅ Attach decoded info to request
    req.user = decoded;
    console.log("hhhhh:", decoded);
    next();
  });
}

// 🧑‍💼 Admin Login Route (no middleware)
router.post('/login', (req, res) => {
  const { email, password ,role='admin'} = req.body;

  // 🔐 Static credentials (for testing)
  if (email === 'admin@gmail.com' && password === 'indra9493' && role === 'admin') {
    const token = jwt.sign(
      { role: 'admin' }, // include role
      process.env.JWT_SECRET || "indra",
      { expiresIn: '1h' }
    );
    res.json({ success: true, message: 'Login successful', token });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// 🔒 Protected Route (only for admin)
router.get('/protected', adminAuth, (req, res) => {
  res.json({ msg: `Hello Admin! Role: ${req.user.role}` });
});

module.exports = router;
