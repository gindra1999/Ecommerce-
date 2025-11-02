// src/components/login/homepageStyles.js
export const homepageStyles = {
  container: {
    padding: "40px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    background: "#f9fafb",
    minHeight: "100vh",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },

  headerTitle: {
    fontSize: "2rem",
    color: "#333",
  },

  welcome: {
    fontWeight: "bold",
  },

  button: (bg) => ({
    padding: "8px 16px",
    background: bg,
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "all 0.2s ease",
  }),

  searchBox: {
    position: "relative",
    maxWidth: "350px",
    marginBottom: "40px",
  },

  searchInput: {
    padding: "12px 45px 12px 15px",
    width: "100%",
    borderRadius: "25px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "1rem",
    transition: "0.3s",
  },

  searchIcon: {
    position: "absolute",
    right: "15px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#888",
    fontSize: "1.2rem",
  },

  filters: {
    display: "flex",
    gap: "20px",
    marginBottom: "30px",
    flexWrap: "wrap",
  },

  cartBtn: {
    padding: "8px 16px",
    background: "#FF9800",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    marginBottom: "30px",
  },

  productGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "30px",
  },

  productCard: {
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    background: "#fff",
    transition: "transform 0.3s, box-shadow 0.3s",
  },

  productImage: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },

  productInfo: {
    padding: "15px",
    textAlign: "center",
  },

  productTitle: {
    margin: "10px 0",
    fontSize: "1.1rem",
  },

  productPrice: {
    fontWeight: "bold",
    fontSize: "1.2rem",
    color: "#e63946",
  },

  actionRow: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginTop: "10px",
    flexWrap: "wrap",
  },
};
