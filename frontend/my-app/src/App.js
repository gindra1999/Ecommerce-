import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RegisterPage from "./components/login/register";
import LoginPage from "./components/login/login";
import Homepage from "./components/homepage/homepage";
import Order from "./components/order/order";
import ProductView from "./components/order/productView";
import CartPage from "./components/cart/cart";
import Cookies from "js-cookie";
import axios from "axios";
import { AuthContext, BuyContext, ViewContext } from "./components/contexts/createcontext";
import { CartProvider } from "./components/cart/cartcontext";
import CheckoutPage from "./components/checkout/checkoutpage";
import DirectCheckoutPage from "./components/checkout/directcheckout";
import OrderPage from "./components/order/order";
import AdminHomepage from "./components/admin/homepage";
//import AddProduct from "./components/admin/addproduct";

function App() {
  const [token, setToken] = useState(Cookies.get("token") || null);
  const [user, setUser] = useState(null);

  console.log(user)
useEffect(() => {
  const fetchUser = async () => {
    if (!token) return;
    console.log("🔐 Token being sent:", token);

    try {
      // 1️⃣ Fetch logged-in user info
      const res = await axios.get("http://localhost:3000/api/me", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUser(res.data);
      console.log("👤 User data:", res.data);

      // 2️⃣ If user is admin, fetch admin-only data
      if (res.data.role === "admin") {
        const adminRes = await axios.get("http://localhost:3000/admin/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log("🧑‍💼 Admin data:", adminRes.data);
      }
    } catch (err) {
      console.error("❌ Failed to fetch user:", err.response?.data || err.message);
    }
  };

  fetchUser();
}, [token]); // ✅ dependency included



  const login = (newToken, userData) => {
    Cookies.set("token", newToken);
    setToken(newToken);
    setUser(userData);
    console.log("User set in context:", userData);
  };

  const logout = () => {
    Cookies.remove("token");
    setToken(null);
    setUser(null);
  };

  const [currentProduct, setCurrentProduct] = useState(null);
  const [buycurrentproduct,setbuycurrentproduct]=useState(null)

  

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      <CartProvider>
        <BuyContext.Provider value={{ buycurrentproduct,setbuycurrentproduct }}>
          <ViewContext.Provider value={{ currentProduct, setCurrentProduct }}>
            <Router>
              <div className="App">
                {/* <AddProduct /> */}
                <h1>Welcome to My E-commerce App</h1>
                <Routes>
                  <Route path="/" element={<LoginPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/home" element={<Homepage />} />
                  <Route path="/order/:id" element={<Order />} />
                  <Route path="/product/:id" element={<ProductView />} />
                  <Route  path="/cart" element={<CartPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/direct-checkout/:id" element={<DirectCheckoutPage />} />
                  <Route path="/orders" element={<OrderPage />} />
                   <Route path="/admin/login" element={<LoginPage />} />
                  
                  <Route path="/admin/dashboard" element={<AdminHomepage />} />

                </Routes>
              </div>
            </Router>
          </ViewContext.Provider>
        </BuyContext.Provider>
      </CartProvider>
    </AuthContext.Provider>
  );
}

export default App;
