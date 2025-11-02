import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("male");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await axios.post("http://localhost:3000/api/register", {
        name,
        email,
        gender,
        phone,
        password,
      });
      setSuccess(res.data.message || "Registration successful!");
      setName("");
      setEmail("");
      setGender("male");
      setPhone("");
      setPassword("");
      setConfirmPassword("");

      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Register</h2>

        {error && <p style={styles.error}>{error}</p>}
        {success && <p style={styles.success}>{success}</p>}

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />

          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            style={styles.input}
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>

          <input
            type="tel"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={styles.input}
            required
          />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={styles.input}
            required
          />

          <label style={styles.checkboxLabel}>
            <input
              type="checkbox"
              onChange={() => setShowPassword(!showPassword)}
              style={{ marginRight: "5px" }}
            />
            Show Password
          </label>

          <button type="submit" style={styles.button} disabled={isLoading}>
            {isLoading ? "Registering..." : "Register"}
          </button>
        </form>

        <p style={styles.loginText}>
          Already have an account?{" "}
          <button
            onClick={() => navigate("/login")}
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
  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    fontSize: "14px",
    marginTop: "5px",
    color: "#00ffff",
  },
  loginText: {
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
