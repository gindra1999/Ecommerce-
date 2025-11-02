import React, { useContext, useEffect, useState } from "react";
import { AuthContext, BuyContext } from "../contexts/createcontext";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./checkout.css";

export default function DirectCheckoutPage() {
  const { token } = useContext(AuthContext);
  const { buycurrentproduct, setbuycurrentproduct } = useContext(BuyContext);

  const { id } = useParams();
  const [product, setproduct] = useState(buycurrentproduct || {});
  const [quantity, setQuantity] = useState(1); // ✅ quantity state added
  const navigate = useNavigate();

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

  // ✅ Fetch product details if not already in context
  useEffect(() => {
    const fetchdetails = async () => {
      if (!buycurrentproduct || !buycurrentproduct.id) {
        const response = await axios(
          `https://api.escuelajs.co/api/v1/products/${id}`
        );
        setproduct(response.data);
        setbuycurrentproduct(response.data);
        console.log(response.data);
      }
    };
    fetchdetails();
  }, [id, setbuycurrentproduct, buycurrentproduct]);

  // ✅ Increment and Decrement handlers
  const incrementQty = () => setQuantity((q) => q + 1);
  const decrementQty = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  // ✅ Total price
  const total = product?.price ? product.price * quantity : 0;

  // ✅ Place order
  const placeOrder = async () => {
    
   // console.log("product",product);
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
  console.log(quantity)
  const orderData = {
    items: [
      {
        productId: product.id || product._id,
        title: product.title,
        price: product.price,
        quantity: quantity,
        total: product.price * quantity,
        image: product.images?.[0],
      },
    ],
    address: selectedAddress,
    paymentMethod,
    totalAmount: total,
    status: "Pending",
    createdAt: new Date(),
  };

  console.log("Order Data:", orderData);
  
  await axios.post("http://localhost:3000/api/orders", orderData, {
        headers: { Authorization: `Bearer ${token}` },
      });

  setOrderPlaced(true);
  setTimeout(() => navigate("/orders"), 2000);
} catch (err) {
  console.error("Order failed:", err.response?.data || err.message);
}

    
  };

  if (orderPlaced) {
    return (
      <div className="success-page">
        <div className="tick">✔</div>
        <h2>Order Placed Successfully 🎉</h2>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h2 className="heading">Checkout</h2>

      {/* ✅ Product Summary */}
      <div className="section">
        <h3>🛒 Your Item</h3>
        {product && (
          <div className="cart-item">
            <img
              src={product.images?.[0] || "https://via.placeholder.com/150"}
              alt={product.title}
              className="cart-img"
            />
            <div>
              <h3>{product.title}</h3>
              <p className="price">₹{product.price}</p>

              {/* ✅ Quantity controls */}
              <div className="qty-controls">
                <button className="qty-btn" onClick={decrementQty}>
                  -
                </button>
                <span className="qty">{quantity}</span>
                <button className="qty-btn" onClick={incrementQty}>
                  +
                </button>
              </div>

              <p className="total">Total: ₹{total}</p>
            </div>
          </div>
        )}
      </div>

      {/* Address Section */}
      <div className="section">
        <h3>📍 Delivery Address</h3>
        {addresses.map((addr) => (
          <label key={addr.id} className="address-box">
            <input
              type="radio"
              name="address"
              onChange={() => setSelectedAddress(addr)}
            />
            <span>
              {addr.fullName}, {addr.street}, {addr.city}, {addr.state} -{" "}
              {addr.pincode}
            </span>
          </label>
        ))}

        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          ➕ Add New Address
        </button>

        {showForm && (
          <div className="form-container">
            <button
              type="button"
              className="close-btn"
              onClick={() => setShowForm(false)}
            >
              ✖
            </button>

            <form className="form" onSubmit={handleAddAddress}>
              {["fullName", "phone", "street", "city", "state", "pincode"].map(
                (field) => (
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
                )
              )}

              <button type="submit" className="btn-submit">
                Save Address
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Payment Section */}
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

      {/* Captcha Section */}
      <div className="section">
        <h3>🔐 Captcha Verification</h3>
        <div className="captcha-box">
          <span className="captcha-text">{captcha}</span>
          <button
            className="btn-small"
            onClick={() => setCaptcha(generateCaptcha())}
          >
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
