import React, { useState } from "react";
import StudentLayout from "../components/StudentLayout";
import api from "../api/client";
import { useToast } from "../components/Toast";
import { useAuth } from "../context/AuthContext";

export default function ContactUs() {
  const { user } = useAuth();
  const showToast = useToast();
  const [form, setForm] = useState({ name: user?.fullName || "", email: user?.email || "", message: "" });
  const [sending, setSending] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      await api.post("/contact", form);
      showToast("Message sent successfully");
      setForm({ ...form, message: "" });
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to send message", "error");
    } finally {
      setSending(false);
    }
  };

  return (
    <StudentLayout title="Contact Us">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 16 }}>
        <div className="card">
          <div className="card-title">Get in Touch</div>
          <div style={{ marginBottom: 14, fontSize: 13.5, color: "var(--text-light)" }}>📞 Phone<br /><span className="muted">+91 9876543210</span></div>
          <div style={{ marginBottom: 14, fontSize: 13.5, color: "var(--text-light)" }}>✉️ Email<br /><span className="muted">library@example.com</span></div>
          <div style={{ fontSize: 13.5, color: "var(--text-light)" }}>📍 Address<br /><span className="muted">123 Library Road, Delhi, India</span></div>
        </div>
        <div className="card">
          <div className="card-title">Send Message</div>
          <form onSubmit={submit}>
            <div className="field">
              <label>Your Name</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="field">
              <label>Your Email</label>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="field">
              <label>Message</label>
              <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </div>
            <button className="btn btn-primary" disabled={sending}>{sending ? "Sending..." : "Send Message"}</button>
          </form>
        </div>
      </div>
    </StudentLayout>
  );
}
