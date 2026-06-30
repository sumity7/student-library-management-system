import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user = await login(email, password);
      navigate(user.role === "admin" ? "/admin/dashboard" : "/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-illustration">
        <div className="stack-icon">📖</div>
      </div>
      <div className="auth-form-side">
        <div className="auth-card">
          <h1>Welcome Back!</h1>
          <div className="sub">Login to your account</div>
          <form onSubmit={submit}>
            <div className="field">
              <label>Email</label>
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="sumit@example.com" />
            </div>
            <div className="field">
              <label>Password</label>
              <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            <div className="flex-between" style={{ marginBottom: 14, fontSize: 12.5 }}>
              <label style={{ display: "flex", alignItems: "center", gap: 6, color: "#4b4f5e" }}>
                <input type="checkbox" style={{ width: "auto" }} /> Remember Me
              </label>
              <span style={{ color: "#2f5ce0", fontWeight: 600, cursor: "pointer" }}>Forgot Password?</span>
            </div>
            {error && <div className="error-text">{error}</div>}
            <button className="btn btn-primary btn-block" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
          <div className="switch-link">
            Don't have an account? <Link to="/register">Register</Link>
          </div>
          <div className="switch-link" style={{ marginTop: 6 }}>
            <Link to="/admin/login">Admin Login</Link>
          </div>
          <div className="muted" style={{ marginTop: 16, fontSize: 11.5, textAlign: "center", color: "#9aa0ad" }}>
            Demo: sumit@example.com / student123
          </div>
        </div>
      </div>
    </div>
  );
}
