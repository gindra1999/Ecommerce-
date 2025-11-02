const mongoose = require('mongoose');
const jwt =require("jsonwebtoken")
const dotenv = require('dotenv');
dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.mongoURL);
        console.log('✅ MongoDB connected successfully');
    } catch (error) {
        console.error('❌ MongoDB connection error:', error.message);
        process.exit(1); // Exit process with failure
    }
};



function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ message: "Access denied, no token provided" });

  const token = authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) return res.status(401).json({ message: "Token missing" });

  jwt.verify(token, process.env.JWT_SECRET || "indra", (err, decoded) => {
    if (err) return res.status(403).json({ message: "Token invalid" });

    req.userId = decoded.id;
    next();
  });
}

module.exports = {connectDB,verifyToken};
