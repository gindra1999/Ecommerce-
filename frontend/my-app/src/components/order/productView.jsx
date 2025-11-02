import { useState, useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { ViewContext, BuyContext, AuthContext } from "../contexts/createcontext";

export default function ProductView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentProduct, setCurrentProduct } = useContext(ViewContext);
  const { handleBuyNow } = useContext(BuyContext);
  const { token } = useContext(AuthContext);

  const [product, setProduct] = useState(currentProduct);
  const [similarProducts, setSimilarProducts] = useState([]);

  // Redirect if not logged in
  useEffect(() => {
    if (!token) {
      alert("Please login first!");
      navigate("/login");
    }
  }, [token, navigate]);

  // Fetch product and similar products
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios(`https://api.escuelajs.co/api/v1/products/${id}`);
        setProduct(response.data);
        setCurrentProduct(response.data);

        if (response.data.category?.id) {
          const sim = await axios(
            `https://api.escuelajs.co/api/v1/categories/${response.data.category.id}/products`
          );
          setSimilarProducts(
            sim.data.filter(p => p.id !== response.data.id).slice(0, 5)
          );
        }
      } catch (error) {
        console.error(error);
      }
    };
    fetchProduct();
  }, [id, setCurrentProduct]);

  if (!product) return <p>Loading product details...</p>;

  return (
    <div style={{ padding: "40px", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: "20px",
          padding: "10px 20px",
          background: "#888",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        ← Back
      </button>

      {/* Product Details */}
      <div style={{ display: "flex", gap: "40px", marginBottom: "50px" }}>
        <img
          src={product.images?.[0] || "https://via.placeholder.com/300"}
          alt={product.title}
          style={{ width: "350px", height: "350px", objectFit: "cover", borderRadius: "12px", boxShadow: "0 8px 20px rgba(0,0,0,0.2)" }}
        />
        <div style={{ maxWidth: "600px" }}>
          <h1 style={{ fontSize: "2rem", marginBottom: "15px", color: "#333" }}>{product.title}</h1>
          <p style={{ fontSize: "1.1rem", marginBottom: "15px", color: "#555" }}>{product.description}</p>
          <p style={{ fontWeight: "bold", fontSize: "1.6rem", color: "#e63946", marginBottom: "10px" }}>₹{product.price}</p>
          <p style={{ marginBottom: "20px" }}><strong>Category:</strong> {product.category?.name || "N/A"}</p>
          <button
            onClick={() => handleBuyNow(product.id, navigate)}
            style={{
              background: "#4CAF50",
              color: "#fff",
              border: "none",
              padding: "12px 25px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "1rem",
              transition: "0.3s",
            }}
            onMouseEnter={e => e.currentTarget.style.background = "#45a049"}
            onMouseLeave={e => e.currentTarget.style.background = "#4CAF50"}
          >
            Buy Now
          </button>
        </div>
      </div>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <div>
          <h2 style={{ marginBottom: "25px", color: "#333" }}>Similar Products</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "25px" }}>
            {similarProducts.map(p => (
              <div
                key={p.id}
                onClick={() => navigate(`/product/${p.id}`)}
                style={{
                  borderRadius: "12px",
                  overflow: "hidden",
                  cursor: "pointer",
                  background: "#fff",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
                  transition: "transform 0.3s, box-shadow 0.3s",
                }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
              >
                <img
                  src={p.images?.[0] || "https://via.placeholder.com/200"}
                  alt={p.title}
                  style={{ width: "100%", height: "160px", objectFit: "cover" }}
                />
                <div style={{ padding: "12px", textAlign: "center" }}>
                  <h4 style={{ marginBottom: "8px", fontSize: "1rem", color: "#333" }}>{p.title}</h4>
                  <p style={{ color: "#e63946", fontWeight: "bold" }}>₹{p.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
