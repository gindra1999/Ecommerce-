import React, { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/createcontext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const url = isAdmin
        ? "http://localhost:3000/admin/login"
        : "http://localhost:3000/api/login";

      const response = await axios.post(url, { email, password });

      const token = response.data.token;
      const userData = response.data.user || { role: "admin" };
      login(token, userData);

      setSuccess("Login successful!");
      setEmail("");
      setPassword("");

      setTimeout(() => {
        navigate(isAdmin ? "/admin/dashboard" : "/home");
      }, 1000);
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  const toggleRole = () => {
    setIsAdmin(!isAdmin);
    setError("");
    setSuccess("");
    setEmail("");
    setPassword("");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>{isAdmin ? "Admin Login" : "User Login"}</h2>

        {error && <p style={styles.error}>{error}</p>}
        {success && <p style={styles.success}>{success}</p>}

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder={isAdmin ? "Admin Email" : "Email"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button} disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p style={styles.toggleText} onClick={toggleRole}>
          {isAdmin ? "Switch to User Login" : "Switch to Admin Login"}
        </p>

        <p style={styles.registerText}>
          Not registered yet?{" "}
          <button
            onClick={() => navigate("/register")}
            style={styles.linkButton}
          >
            Click here
          </button>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #000000, #1a1a1a, #2b2b2b)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
    fontFamily: "Poppins, sans-serif",
  },
  card: {
    background: "rgba(20, 20, 20, 0.9)",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 0 25px rgba(0, 255, 255, 0.2)",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center",
    backdropFilter: "blur(10px)",
  },
  title: {
    marginBottom: "20px",
    fontSize: "26px",
    fontWeight: "bold",
    color: "#00ffff",
    letterSpacing: "1px",
  },
  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "1px solid #00ffff",
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
    fontSize: "16px",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(90deg, #00ffff, #007bff)",
    color: "#000",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px",
    transition: "0.3s",
  },
  toggleText: {
    marginTop: "15px",
    color: "#00ffff",
    textDecoration: "underline",
    cursor: "pointer",
    fontSize: "15px",
  },
  registerText: {
    marginTop: "15px",
    fontSize: "14px",
  },
  linkButton: {
    background: "none",
    border: "none",
    color: "#00ffff",
    textDecoration: "underline",
    cursor: "pointer",
    fontSize: "15px",
  },
  error: { color: "#ff4d4d", fontSize: "14px", marginBottom: "10px" },
  success: { color: "#00ff99", fontSize: "14px", marginBottom: "10px" },
};
