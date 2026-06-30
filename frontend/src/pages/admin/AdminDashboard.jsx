import React, { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api/client";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis } from "recharts";

const COLORS = ["#3b6bf6", "#2fd6c4", "#f5b942", "#f15b6c"];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/admin/dashboard").then((res) => setStats(res.data));
  }, []);

  const barData = stats
    ? Object.entries(stats.dayCounts).map(([day, count]) => ({ day, count }))
    : [];

  const pieData = stats
    ? stats.membershipAgg.map((m) => ({ name: m._id || "Free", value: m.count }))
    : [];

  return (
    <AdminLayout title="Dashboard">
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-label">Students</div>
          <div className="stat-value accent-blue">{stats?.totalStudents ?? "—"}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Bookings</div>
          <div className="stat-value accent-teal">{stats?.totalBookings ?? "—"}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Books</div>
          <div className="stat-value accent-amber">{stats?.totalBooks ?? "—"}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Revenue</div>
          <div className="stat-value">₹{stats?.totalRevenue ?? "—"}</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16 }}>
        <div className="card">
          <div className="card-title">Monthly Bookings</div>
          {barData.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={barData}>
                <XAxis dataKey="day" stroke="#6d7aa0" fontSize={12} />
                <YAxis stroke="#6d7aa0" fontSize={12} />
                <Tooltip contentStyle={{ background: "#16264e", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8 }} labelStyle={{ color: "#eef2ff" }} />
                <Bar dataKey="count" fill="#3b6bf6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="muted">No booking data yet.</p>
          )}
        </div>
        <div className="card">
          <div className="card-title">Membership Overview</div>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "#16264e", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8 }} labelStyle={{ color: "#eef2ff" }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="muted">No membership data yet.</p>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
