import React, { useState } from "react";
import axios from "axios";

export default function AddProduct() {
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    category: { id: "" },
    images: [""],
  });

  const [message, setMessage] = useState("");

  // 🔹 Auto-generate unique slug
  const makeSlug = (title) =>
    title.toLowerCase().replace(/\s+/g, "-") + "-" + Date.now();

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith("category.")) {
      // For nested category
      const field = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        category: { ...prev.category, [field]: value },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const productData = {
      title: formData.title,
      slug: makeSlug(formData.title), // ✅ unique slug
      price: Number(formData.price),
      description: formData.description,
      categoryId: Number(formData.category.id || 1),
      images: formData.images.filter((img) => img.trim() !== ""),
    };

    try {
      const res = await axios.post(
        "https://api.escuelajs.co/api/v1/products",
        productData
      );

      setMessage("✅ Product Added Successfully!");
      console.log("New Product:", res.data);

      // Reset form
      setFormData({
        title: "",
        price: "",
        description: "",
        category: { id: "" },
        images: [""],
      });
    } catch (err) {
      setMessage("❌ Error adding product!");
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          style={styles.input}
          type="text"
          name="title"
          placeholder="Product Name"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <input
          style={styles.input}
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <textarea
          style={styles.input}
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />
        <input
          style={styles.input}
          type="number"
          name="category.id"
          placeholder="Category ID (e.g. 1)"
          value={formData.category.id}
          onChange={handleChange}
          required
        />
        <input
          style={styles.input}
          type="text"
          name="images[0]"
          placeholder="Image URL"
          value={formData.images[0]}
          onChange={(e) =>
            setFormData((prev) => ({
              ...prev,
              images: [e.target.value],
            }))
          }
          required
        />

        <button type="submit" style={styles.btn}>
          Add Product
        </button>
      </form>
      {message && <p style={{ marginTop: "10px" }}>{message}</p>}
    </div>
  );
}

// 🎨 Styles
const styles = {
  container: {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    background: "#f9f9f9",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  form: { display: "flex", flexDirection: "column", gap: "10px" },
  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "6px",
  },
  btn: {
    background: "#007bff",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
