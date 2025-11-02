const mongoose = require('mongoose');
const dotenv = require('dotenv');

const Usermodel = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: {
  type: String,
  required: true,
  default: "user",  // ✅ correct spelling and value
},

    gender: { type: String, enum: ['male', 'female', 'other'], required: true },
    phone: { type: String, required: true, unique: true, match: [/^\d{10}$/, 'Phone number must be exactly 10 digits'] },
    password: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', Usermodel);
module.exports = User;
