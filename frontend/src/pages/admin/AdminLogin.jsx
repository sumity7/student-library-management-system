import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AdminLogin() {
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
      if (user.role !== "admin") {
        setError("This account is not an admin account");
        return;
      }
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap" style={{ justifyContent: "center" }}>
      <div className="auth-form-side">
        <div className="auth-card" style={{ background: "#fff", border: "1px solid #ece8da", borderRadius: 16, padding: 32 }}>
          <h1>Admin Login</h1>
          <div className="sub">Sign in to manage Student Library</div>
          <form onSubmit={submit}>
            <div className="field">
              <label>Email</label>
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@gmail.com" />
            </div>
            <div className="field">
              <label>Password</label>
              <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            {error && <div className="error-text">{error}</div>}
            <button className="btn btn-primary btn-block" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
          <div className="switch-link">
            <Link to="/login">Back to Home</Link>
          </div>
          <div className="muted" style={{ marginTop: 16, fontSize: 11.5, textAlign: "center", color: "#9aa0ad" }}>
            Demo: admin@gmail.com / admin123
          </div>
        </div>
      </div>
    </div>
  );
}
