const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { connectDB } = require("./config/db");
const authRoutes = require("./routes/auth");
const cartRoutes = require("./cartcontroller");
const Order = require("./models/order");
const User = require("./models/user");   // ✅ import User model
const verifyToken = require("./config/middleware"); // ✅ correct import
const admin=require("./admin/config")
const Userinfo = require("./admin/usersinfo");
const orderupdate = require("./admin/orderupdate");
//const orderRoutes = require("./admin/orderRoutes");
dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect DB
connectDB();

// Logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`, req.body || {});
  next();
});

// ✅ Mount routes
app.use("/api", authRoutes);
app.use("/api/cart", cartRoutes);
app.use("/admin",admin); // Admin routes
app.use("/admin/users", Userinfo); // User info routes
// Order update routes


app.use("/api/orders", orderupdate);

// ✅ User restore route (for frontend refresh)
app.get("/api/me", verifyToken, async (req, res) => {
  console.log("Restoring user for ID:", req.user.id);
  try {
    const user = await User.findById(req.user.id);
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Test route
app.get("/", verifyToken, (req, res) => {
  res.send("Welcome to the E-commerce API");
});

app.listen(3000, () => console.log("🚀 Server running at http://localhost:3000"));
