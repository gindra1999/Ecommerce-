import React, { useContext, useState } from "react";
import { CartContext } from "../cart/cartcontext";
import { AuthContext } from "../contexts/createcontext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./checkout.css";

export default function CheckoutPage() {
  const { cart, increaseQuantity, decreaseQuantity, clearCart } = useContext(CartContext);
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      fullName: "Indra Kumar",
      phone: "9876543210",
      street: "123 Main Street",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500001",
    },
  ]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [newAddress, setNewAddress] = useState({
    fullName: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [showForm, setShowForm] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  function generateCaptcha() {
    return Math.random().toString(36).substring(2, 7).toUpperCase();
  }

  const handleAddAddress = (e) => {
    e.preventDefault();
    const newAddr = { ...newAddress, id: Date.now() };
    setAddresses([...addresses, newAddr]);
    setNewAddress({
      fullName: "",
      phone: "",
      street: "",
      city: "",
      state: "",
      pincode: "",
    });
    setShowForm(false);
  };

  const placeOrder = async () => {
    if (!selectedAddress) {
      alert("Please select an address 🚚");
      return;
    }
    if (captchaInput !== captcha) {
      alert("❌ Captcha does not match!");
      setCaptcha(generateCaptcha());
      setCaptchaInput("");
      return;
    }

    try {
      const orderData = {
        items: cart.map((item) => ({
          productId: item.id || item._id,
          title: item.title,
          price: item.price,
          quantity: item.quantity,
          total: item.price * item.quantity,
          image: item.images?.[0],
        })),
        address: selectedAddress,
        paymentMethod,
        totalAmount: total,
        status: "Pending",
        createdAt: new Date(),
      };

      await axios.post("http://localhost:3000/api/orders", orderData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      clearCart();
      setOrderPlaced(true);
      setTimeout(() => navigate("/orders"), 2000);
    } catch (err) {
      console.error("Order failed:", err.response?.data || err.message);
      alert("Order failed! Please try again.");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-container empty-cart">
        <h2>Your cart is empty 🛒</h2>
        <button className="btn-primary" onClick={() => navigate("/home")}>
          Go to Home
        </button>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="checkout-container success-page">
        <div className="tick">✔</div>
        <h2>Order Placed Successfully 🎉</h2>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <h2 className="heading">Checkout</h2>

      {/* Cart Items */}
      <div className="section">
        <h3>🛍️ Your Items</h3>
        {cart.map((item) => (
          <div key={item.id || item._id} className="cart-item">
            <img
              src={item.images?.[0] || "https://via.placeholder.com/150"}
              alt={item.title}
              className="cart-img"
            />
            <div>
              <h4>{item.title}</h4>
              <p>
                ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
              </p>
              <div>
                <button className="btn-small" onClick={() => increaseQuantity(item.id)}>
                  +
                </button>
                <button className="btn-small" onClick={() => decreaseQuantity(item.id)}>
                  -
                </button>
              </div>
            </div>
          </div>
        ))}
        <h3>Total Amount: ₹{total}</h3>
      </div>

      {/* Delivery Address */}
      <div className="section">
        <h3>📍 Delivery Address</h3>
        {addresses.map((addr) => (
          <label key={addr.id} className="address-box">
            <input type="radio" name="address" onChange={() => setSelectedAddress(addr)} />
            <span>
              {addr.fullName}, {addr.street}, {addr.city}, {addr.state} - {addr.pincode}
            </span>
          </label>
        ))}
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          ➕ Add New Address
        </button>

        {showForm && (
          <div className="form-container">
            <button type="button" className="close-btn" onClick={() => setShowForm(false)}>
              ✖
            </button>
            <form className="form" onSubmit={handleAddAddress}>
              {["fullName", "phone", "street", "city", "state", "pincode"].map((field) => (
                <input
                  key={field}
                  className="input"
                  type="text"
                  placeholder={field}
                  value={newAddress[field]}
                  onChange={(e) =>
                    setNewAddress({ ...newAddress, [field]: e.target.value })
                  }
                  required
                />
              ))}
              <button type="submit" className="btn-submit">
                Save Address
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Payment */}
      <div className="section">
        <h3>💳 Payment Method</h3>
        <label className="address-box">
          <input
            type="radio"
            name="payment"
            value="COD"
            checked={paymentMethod === "COD"}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          Cash on Delivery (COD)
        </label>
      </div>

      {/* Captcha */}
      <div className="section">
        <h3>🔐 Captcha Verification</h3>
        <div className="captcha-box">
          <span className="captcha-text">{captcha}</span>
          <button className="btn-small" onClick={() => setCaptcha(generateCaptcha())}>
            ↻ Refresh
          </button>
        </div>
        <input
          className="input"
          type="text"
          placeholder="Enter captcha"
          value={captchaInput}
          onChange={(e) => setCaptchaInput(e.target.value.toUpperCase())}
        />
      </div>

      <button className="btn-primary" onClick={placeOrder}>
        Place Order ✅
      </button>
    </div>
  );
}
