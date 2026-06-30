import React, { useEffect, useState } from "react";
import StudentLayout from "../components/StudentLayout";
import api from "../api/client";

export default function Announcements() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/announcements").then((res) => setItems(res.data.announcements));
  }, []);

  const icon = (type) => (type === "alert" ? "🔴" : type === "success" ? "🟢" : "🔵");

  return (
    <StudentLayout title="Announcements">
      <div className="card">
        {items.length === 0 ? (
          <div className="empty-state">No announcements yet.</div>
        ) : (
          items.map((a) => (
            <div key={a._id} className="flex-between" style={{ padding: "14px 4px", borderBottom: "1px solid var(--border-soft)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span>{icon(a.type)}</span>
                <span style={{ color: "var(--text-light)", fontWeight: 600, fontSize: 13.5 }}>{a.title}</span>
              </div>
              <span className="muted" style={{ fontSize: 12 }}>{a.date}</span>
            </div>
          ))
        )}
      </div>
    </StudentLayout>
  );
}
