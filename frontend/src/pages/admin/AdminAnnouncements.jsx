import React, { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api/client";
import { useToast } from "../../components/Toast";

export default function AdminAnnouncements() {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState("");
  const [type, setType] = useState("info");
  const showToast = useToast();

  const load = async () => {
    const res = await api.get("/announcements");
    setItems(res.data.announcements);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const date = new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    await api.post("/announcements", { title, type, date });
    setTitle("");
    showToast("Announcement posted");
    load();
  };

  const remove = async (id) => {
    await api.delete(`/announcements/${id}`);
    load();
  };

  return (
    <AdminLayout title="Announcements">
      <div className="card mb-12">
        <div className="card-title">Post New Announcement</div>
        <form onSubmit={submit} style={{ display: "flex", gap: 10 }}>
          <input
            required
            placeholder="Announcement title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ flex: 1, background: "var(--navy-850)", border: "1px solid var(--border-soft)", borderRadius: 8, padding: "11px 13px", color: "var(--text-light)" }}
          />
          <select value={type} onChange={(e) => setType(e.target.value)} style={{ background: "var(--navy-850)", border: "1px solid var(--border-soft)", borderRadius: 8, color: "var(--text-light)", padding: "0 10px" }}>
            <option value="info">Info</option>
            <option value="success">Success</option>
            <option value="alert">Alert</option>
          </select>
          <button className="btn btn-primary">Post</button>
        </form>
      </div>

      <div className="card">
        {items.map((a) => (
          <div key={a._id} className="flex-between" style={{ padding: "12px 0", borderBottom: "1px solid var(--border-soft)" }}>
            <div>
              <span style={{ color: "var(--text-light)", fontWeight: 600, fontSize: 13.5 }}>{a.title}</span>
              <span className="muted" style={{ fontSize: 11.5, marginLeft: 10 }}>{a.date}</span>
            </div>
            <button className="btn btn-danger btn-sm" onClick={() => remove(a._id)}>🗑️</button>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
