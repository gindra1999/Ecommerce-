import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext, BuyContext, ViewContext } from "../contexts/createcontext";
import { FaSearch } from "react-icons/fa";
import { CartContext } from "../cart/cartcontext";

export default function Homepage() {
  const navigate = useNavigate();
  const { logout, user, token } = useContext(AuthContext);
  const { setCurrentProduct } = useContext(ViewContext);
  const { addToCart, cart } = useContext(CartContext);
  const { setbuycurrentproduct } = useContext(BuyContext);

  const [data, setData] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [query, setQuery] = useState("");

  const [category, setCategory] = useState("");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [rating, setRating] = useState(0);
  const [brand, setBrand] = useState("");

  useEffect(() => {
    if (!token) navigate("/login");
  }, [token, navigate]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios("https://api.escuelajs.co/api/v1/products");
        setAllProducts(response.data);
        setData(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    let filtered = allProducts;

    if (query) {
      const lower = query.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(lower) ||
          p.description.toLowerCase().includes(lower) ||
          p.category?.name?.toLowerCase().includes(lower)
      );
    }

    if (category) filtered = filtered.filter((p) => p.category?.name === category);
    if (brand) filtered = filtered.filter((p) => p.brand?.toLowerCase() === brand.toLowerCase());
    if (rating) filtered = filtered.filter((p) => (p.rating?.rate || 0) >= rating);
    filtered = filtered.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    setData(filtered);
  }, [query, category, priceRange, rating, brand, allProducts]);

  return (
    <div style={styles.container}>
      <Header user={user} logout={logout} token={token} />
      <SearchBar query={query} setQuery={setQuery} />
      <Filters
        category={category}
        setCategory={setCategory}
        priceRange={priceRange}
        setPriceRange={setPriceRange}
        rating={rating}
        setRating={setRating}
        brand={brand}
        setBrand={setBrand}
        resetFilters={() => {
          setCategory("");
          setPriceRange([0, 1000]);
          setRating(0);
          setBrand("");
          setQuery("");
        }}
      />

      <button style={styles.cartBtn} onClick={() => navigate("/cart")}>
        🛒 View Cart ({cart.length})
      </button>

      <ProductGrid
        data={data}
        setbuycurrentproduct={setbuycurrentproduct}
        setCurrentProduct={setCurrentProduct}
        addToCart={addToCart}
        navigate={navigate}
      />
    </div>
  );
}

/* ---------- Sub Components ---------- */

function Header({ user, logout, token }) {
  const navigate = useNavigate();
  const { cart } = useContext(CartContext);

  return (
    <div style={styles.header}>
      <h1 style={styles.title}>🛍 Our Products</h1>
      {token && (
        <div style={styles.headerButtons}>
          <span style={{ fontWeight: "bold", color: "#00ffff" }}>
            Welcome, {user?.name}
          </span>

          <button onClick={() => navigate("/orders")} style={styles.btnBlue}>
            📦 My Orders
          </button>
          <button onClick={() => navigate("/cart")} style={styles.btnOrange}>
            🛒 Cart ({cart.length})
          </button>
          <button onClick={logout} style={styles.btnRed}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

function SearchBar({ query, setQuery }) {
  return (
    <div style={styles.searchWrapper}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search products..."
        style={styles.searchInput}
      />
      <FaSearch style={styles.searchIcon} />
    </div>
  );
}

function Filters({
  category,
  setCategory,
  priceRange,
  setPriceRange,
  rating,
  setRating,
  brand,
  setBrand,
  resetFilters,
}) {
  return (
    <div style={styles.filters}>
      <select style={styles.select} value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option value="Clothes">Clothes</option>
        <option value="Shoes">Shoes</option>
        <option value="Electronics">Electronics</option>
        <option value="Furniture">Furniture</option>
      </select>

      <div>
        <label style={{ color: "#fff" }}>Price: </label>
        <input
          type="number"
          value={priceRange[0]}
          onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
          style={styles.priceInput}
        />
        -
        <input
          type="number"
          value={priceRange[1]}
          onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
          style={styles.priceInput}
        />
      </div>

      <select
        style={styles.select}
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
      >
        <option value={0}>All Ratings</option>
        <option value={3}>3★ & above</option>
        <option value={4}>4★ & above</option>
        <option value={5}>5★ only</option>
      </select>

      <input
        type="text"
        placeholder="Brand..."
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
        style={styles.input}
      />

      <button onClick={resetFilters} style={styles.btnGray}>
        Reset
      </button>
    </div>
  );
}

function ProductGrid({ data, setbuycurrentproduct, setCurrentProduct, addToCart, navigate }) {
  if (data.length === 0) {
    return <p style={{ color: "#bbb", textAlign: "center" }}>No products found.</p>;
  }

  return (
    <div style={styles.grid}>
      {data.map((p) => (
        <div key={p.id} style={styles.card}>
          <img
            src={p.images?.[0] || "https://via.placeholder.com/200"}
            alt={p.title}
            style={styles.image}
          />
          <div style={{ padding: "15px", textAlign: "center" }}>
            <h3 style={{ color: "#00ffff" }}>{p.title}</h3>
            <p style={{ color: "#00ff99", fontWeight: "bold" }}>₹{p.price}</p>

            <div style={styles.btnGroup}>
              <button
                onClick={() => {
                  setbuycurrentproduct(p);
                  navigate(`/direct-checkout/${p.id}`);
                }}
                style={styles.btnGreen}
              >
                Buy Now
              </button>
              <button
                onClick={() => {
                  setCurrentProduct(p);
                  navigate(`/product/${p.id}`);
                }}
                style={styles.btnBlue}
              >
                View
              </button>
              <button onClick={() => addToCart(p)} style={styles.btnOrange}>
                🛒 Add
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Styles ---------- */
const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #000, #111, #1c1c1c)",
    padding: "40px",
    color: "#fff",
    fontFamily: "Poppins, sans-serif",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },
  title: { fontSize: "2rem", color: "#00ffff", fontWeight: "bold" },
  headerButtons: { display: "flex", gap: "15px", alignItems: "center" },
  searchWrapper: { position: "relative", maxWidth: "350px", marginBottom: "40px" },
  searchInput: {
    width: "100%",
    padding: "12px 45px 12px 15px",
    borderRadius: "25px",
    border: "1px solid #00ffff",
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
    fontSize: "1rem",
  },
  searchIcon: {
    position: "absolute",
    right: "15px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#00ffff",
  },
  filters: {
    display: "flex",
    gap: "20px",
    marginBottom: "30px",
    flexWrap: "wrap",
  },
  select: {
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
    border: "1px solid #00ffff",
    borderRadius: "8px",
    padding: "8px",
  },
  priceInput: {
    width: "70px",
    background: "rgba(255,255,255,0.1)",
    border: "1px solid #00ffff",
    borderRadius: "6px",
    color: "#fff",
    padding: "4px",
  },
  input: {
    background: "rgba(255,255,255,0.1)",
    border: "1px solid #00ffff",
    borderRadius: "8px",
    color: "#fff",
    padding: "8px",
  },
  cartBtn: {
    background: "linear-gradient(90deg, #00ffff, #007bff)",
    color: "#000",
    border: "none",
    borderRadius: "8px",
    padding: "10px 20px",
    cursor: "pointer",
    fontWeight: "bold",
    marginBottom: "30px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "30px",
  },
  card: {
    background: "rgba(30,30,30,0.9)",
    borderRadius: "15px",
    boxShadow: "0 0 25px rgba(0,255,255,0.15)",
    overflow: "hidden",
    transition: "0.3s",
  },
  image: { width: "100%", height: "200px", objectFit: "cover" },
  btnGroup: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginTop: "10px",
    flexWrap: "wrap",
  },
  btnBlue: { ...btnStyle("#00bfff") },
  btnGreen: { ...btnStyle("#00ff99") },
  btnOrange: { ...btnStyle("#ff9800") },
  btnRed: { ...btnStyle("#ff4d4d") },
  btnGray: { ...btnStyle("#555") },
};

function btnStyle(color) {
  return {
    background: color,
    color: "#000",
    border: "none",
    borderRadius: "8px",
    padding: "10px 15px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s",
  };
}
