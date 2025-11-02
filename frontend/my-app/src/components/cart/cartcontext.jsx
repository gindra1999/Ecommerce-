import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { AuthContext } from "../contexts/createcontext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [cart, setCart] = useState([]);

  // Load cart from DB
  useEffect(() => {
    if (!user?._id) return;
    axios
      .get(`http://localhost:3000/api/cart/${user._id}`)
      .then((res) => setCart(res.data.items || []))
      .catch((err) => console.error("Error fetching cart:", err));
  }, [user]);

 const increaseQuantity = (productId) => {
  console.log("increase", productId);
  console.log(cart)
  setCart((prev) =>
    prev.map((item) =>
      item.productId === productId
        ? { ...item, quantity: (item.quantity || 1) + 1 }
        : item
    )
  );
};

const decreaseQuantity = (productId) => {
  console.log("decrease", productId);
  setCart((prev) =>
    prev.map((item) =>
      item.productId === productId && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    )
  );
};


  // Add item
  const addToCart = async (item) => {
     console.log("Sending item to backend:", item); 
    if (!user?._id) {
      console.error("User not logged in");
      return;
    }
    try {
      const res = await axios.post(
        `http://localhost:3000/api/cart/${user._id}`,
        { item }
      );
      console.log("Cart updated:", res);
      setCart(res.data.items);
    } catch (err) {
      console.error("Error adding to cart:", err.response?.data || err.message);
    }
  };

  // Remove item
 // Remove item
const removeFromCart = async (productId) => {
  try {
    const res = await axios.delete(
      `http://localhost:3000/api/cart/${user._id}/${productId}`
    );
    setCart(res.data.items);
  } catch (err) {
    console.error("Error removing from cart:", err.response?.data || err.message);
  }
};


  // Clear cart
  const clearCart = async () => {
    try {
      await axios.delete(`http://localhost:3000/api/cart/${user._id}`);
      setCart([]);
    } catch (err) {
      console.error("Error clearing cart:", err);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        increaseQuantity,
        decreaseQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
