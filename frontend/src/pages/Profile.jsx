import React, { useState } from "react";
import StudentLayout from "../components/StudentLayout";
import { useAuth } from "../context/AuthContext";
import api from "../api/client";
import { useToast } from "../components/Toast";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const showToast = useToast();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    fullName: user?.fullName || "",
    phone: user?.phone || "",
    college: user?.college || "",
    course: user?.course || "",
  });
  const [saving, setSaving] = useState(false);

  const initials = (user?.fullName || "S")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.put("/profile", form);
      updateUser({ ...user, ...res.data.user });
      showToast("Profile updated successfully");
      setEditing(false);
    } catch (err) {
      showToast(err.response?.data?.message || "Update failed", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <StudentLayout title="My Profile">
      <div className="card" style={{ maxWidth: 480 }}>
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div className="avatar-circle" style={{ width: 70, height: 70, fontSize: 24, margin: "0 auto 12px" }}>{initials}</div>
          <div style={{ color: "var(--text-light)", fontSize: 18, fontWeight: 700 }}>{user?.fullName}</div>
          <div className="muted" style={{ fontSize: 13 }}>{user?.email}</div>
        </div>

        {editing ? (
          <form onSubmit={save}>
            <div className="field">
              <label>Full Name</label>
              <input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
            </div>
            <div className="field">
              <label>Phone</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className="field">
              <label>College</label>
              <input value={form.college} onChange={(e) => setForm({ ...form, college: e.target.value })} />
            </div>
            <div className="field">
              <label>Course</label>
              <input value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} />
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-primary" disabled={saving}>{saving ? "Saving..." : "Save Changes"}</button>
              <button type="button" className="btn btn-outline" onClick={() => setEditing(false)}>Cancel</button>
            </div>
          </form>
        ) : (
          <>
            {[
              ["Phone", user?.phone],
              ["College", user?.college || "—"],
              ["Course", user?.course || "—"],
              ["Membership", `${user?.membership} (${user?.membershipActive ? "Active" : "Inactive"})`],
            ].map(([label, value]) => (
              <div key={label} className="flex-between" style={{ padding: "10px 0", borderBottom: "1px solid var(--border-soft)" }}>
                <span className="muted" style={{ fontSize: 12.5 }}>{label}</span>
                <span style={{ color: "var(--text-light)", fontWeight: 600, fontSize: 13 }}>{value}</span>
              </div>
            ))}
            <button className="btn btn-primary" style={{ marginTop: 18 }} onClick={() => setEditing(true)}>Edit Profile</button>
          </>
        )}
      </div>
    </StudentLayout>
  );
}
