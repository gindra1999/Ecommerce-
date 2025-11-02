const express = require("express");
const bcrypt = require("bcrypt");
const router = express.Router();
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();
const User = require('../models/user');

router.post('/register', async (req, res) => {
  const { name, email, gender, phone, password } = req.body;
  console.log("Received registration data:", req.body);

  try {
    console.log("Processing registration for:", name);
    // 1. Validation
    if (!name || !email || !gender || !phone || !password) {
      return res.status(401).json("All fields are required");
    }

    // 2. Check if user already exists (email or phone)
    const existingUser = await User.findOne({
      $or: [{ email }, { phone }]
    });

    if (existingUser) {
      return res.status(409).json({ message: 'Email or phone already in use' });
    }

    // 3. Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
console.log("Hashed password:", hashedPassword);
    // 4. Create and save user
    const newUser = new User({
      name,
      email,
      gender,
      phone,
      password: hashedPassword
    });

    await newUser.save();

    res.status(201).json({ message: 'User registered successfully' });
    console.log("User registered successfully:", newUser);
  } 
  catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  console.log(password);

  try {
    console.log(email)
    // 1. Validate input
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // 2. Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // 3. Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    // 4. Generate JWT token
    const token = jwt.sign({ id: user._id }, "indra", { expiresIn: '1h' });

    res.status(200).json({ message: 'Login successful', user, token });
    console.log("User logged in successfully:", user);
  } 
  catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;
