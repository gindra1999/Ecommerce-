import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../contexts/createcontext";
import "./order.css";

export default function OrdersPage() {
  const { token } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      console.log("Fetching orders with token:", token); // ✅ debug
      try {
        const res = await axios.get("http://localhost:3000/api/orders/my-orders", {
          headers: { Authorization: `Bearer ${token}` },
        });
console.log("Fetched orders:", res.data); // ✅ debug
        // Sort orders by created date (latest first)
        const sorted = res.data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setOrders(sorted);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token]);

  if (loading) {
    return <h2 className="loading">Loading orders...</h2>;
  }

  if (orders.length === 0) {
    return (
      <div className="empty-orders">
        <h2>No Orders Yet 😕</h2>
        <p>Your orders will appear here once you place one.</p>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <h2 className="heading">📦 My Orders</h2>

      {orders.map((order) => (
        <div key={order._id} className="order-card">
          <div className="order-header">
            <div>
              <h3>🆔 Order ID: {order._id}</h3>
              <p className="date">
                {new Date(order.createdAt).toLocaleString("en-IN", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
            </div>
            <span className={`status ${order.status.toLowerCase()}`}>
              {order.status}
            </span>
          </div>

          <div className="order-items">
            {order.items.map((item, index) => (
              <div key={index} className="order-item">
                <img
                  src={item.image || "https://via.placeholder.com/100"}
                  alt={item.title}
                  className="item-img"
                />
                <div>
                  <h4>{item.title}</h4>
                  <p>
                    ₹{item.price} × {item.quantity} ={" "}
                    <strong>₹{item.total}</strong>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="order-footer">
            <p>
              <strong>Total:</strong> ₹{order.totalAmount}
            </p>
            <p>
              <strong>Payment:</strong> {order.paymentMethod}
            </p>
            <p>
              <strong>Address:</strong> {order.address.fullName},{" "}
              {order.address.street}, {order.address.city},{" "}
              {order.address.state} - {order.address.pincode}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
