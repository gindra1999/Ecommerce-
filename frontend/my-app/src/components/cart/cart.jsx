import { useContext } from "react";
import { CartContext } from "./cartcontext";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const { cart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } =
    useContext(CartContext);
  const navigate = useNavigate();

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "50px",
          fontSize: "1.5rem",
          color: "#666",
        }}
      >
        🛒 Your cart is empty!
      </div>
    );
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>🛍 Your Cart</h1>
      {cart.map((item) => (
        <div
          key={item.productId||item.id}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#fff",
            padding: "15px",
            borderRadius: "10px",
            marginBottom: "15px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            <img
              src={item.images?.[0]}
              alt={item.title}
              style={{ width: "80px", height: "80px", borderRadius: "8px" }}
            />
            <div>
              <h3>{item.title}</h3>
              <p style={{ color: "#e63946", fontWeight: "bold" }}>
                ₹{item.price}
              </p>
            </div>
          </div>

          {/* Quantity controls */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button onClick={() => decreaseQuantity(item.productId)}>➖</button>
            <span>{item.quantity}</span>
            <button onClick={() => increaseQuantity(item.productId)}>➕</button>
          </div>

          <button
            onClick={() => removeFromCart(item.productId)}
            style={{ background: "red", color: "white", padding: "8px 12px" }}
          >
            ❌ Remove
          </button>
        </div>
      ))}

      <h2>Total: ₹{totalPrice}</h2>
      <button onClick={() => navigate("/checkout")}>Proceed to Checkout</button>
      <button onClick={clearCart}>Clear Cart</button>
    </div>
  );
}
