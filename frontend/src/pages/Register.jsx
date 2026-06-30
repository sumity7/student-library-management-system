import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    college: "",
    course: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await register(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-illustration">
        <div className="stack-icon">📚</div>
      </div>
      <div className="auth-form-side">
        <div className="auth-card">
          <h1>Create Your Account</h1>
          <div className="sub">Join our library community today</div>
          <form onSubmit={submit}>
            <div className="field">
              <label>Full Name</label>
              <input required value={form.fullName} onChange={update("fullName")} placeholder="Sumit Yadav" />
            </div>
            <div className="field-row">
              <div className="field">
                <label>Email</label>
                <input required type="email" value={form.email} onChange={update("email")} placeholder="sumit@example.com" />
              </div>
              <div className="field">
                <label>Phone</label>
                <input required value={form.phone} onChange={update("phone")} placeholder="9876543210" />
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label>College</label>
                <input value={form.college} onChange={update("college")} placeholder="ABC College" />
              </div>
              <div className="field">
                <label>Course</label>
                <input value={form.course} onChange={update("course")} placeholder="B.Tech CSE" />
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label>Password</label>
                <input required type="password" value={form.password} onChange={update("password")} placeholder="••••••••" />
              </div>
              <div className="field">
                <label>Confirm Password</label>
                <input required type="password" value={form.confirmPassword} onChange={update("confirmPassword")} placeholder="••••••••" />
              </div>
            </div>
            {error && <div className="error-text">{error}</div>}
            <button className="btn btn-primary btn-block" disabled={loading}>
              {loading ? "Creating account..." : "Register"}
            </button>
          </form>
          <div className="switch-link">
            Already have an account? <Link to="/login">Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
