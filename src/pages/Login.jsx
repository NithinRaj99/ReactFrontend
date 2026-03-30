import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/auth.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); // stop page refresh
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        `${baseUrl}/auth/login`, // 👈 your backend URL
        {
          email,
          password,
        },
          {
    withCredentials: true,
    headers: {
      "Content-Type": "application/json",
    },
  }
      );

      // example: store token
      localStorage.setItem("coursetoken", response.data.accessToken);
      localStorage.setItem("coursertoken", response.data.refreshToken);

      // redirect after login
      navigate("/UserProfile");
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card glass">
        <h2>Welcome Back 👋</h2>
        <p className="auth-subtitle">Login to continue learning</p>

        <form className="auth-form" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className="error-text">{error}</p>}

          <button className="btn glass-btn" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="auth-footer">
          Don’t have an account? <a href="/signup">Sign up</a>
        </p>
      </div>
    </div>
  );
}
