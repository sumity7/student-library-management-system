import React, { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api/client";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function AdminReports() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/admin/reports").then((res) => setData(res.data));
  }, []);

  const chartData = data
    ? data.recentBookings
        .slice()
        .reverse()
        .map((b, i) => ({ name: `#${i + 1}`, amount: b.amount }))
    : [];

  return (
    <AdminLayout title="Reports & Analytics">
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-label">Today's Income</div>
          <div className="stat-value accent-teal">₹{data?.todaysIncome ?? "—"}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Monthly Income</div>
          <div className="stat-value accent-blue">₹{data?.monthlyIncome ?? "—"}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Bookings</div>
          <div className="stat-value">{data?.totalBookings ?? "—"}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Occupancy Rate</div>
          <div className="stat-value accent-amber">{data?.occupancyRate ?? 0}%</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16 }}>
        <div className="card">
          <div className="card-title">Bookings Overview</div>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData}>
                <XAxis dataKey="name" stroke="#6d7aa0" fontSize={11} />
                <YAxis stroke="#6d7aa0" fontSize={11} />
                <Tooltip contentStyle={{ background: "#16264e", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8 }} labelStyle={{ color: "#eef2ff" }} />
                <Line type="monotone" dataKey="amount" stroke="#3b6bf6" strokeWidth={2} dot={{ fill: "#3b6bf6" }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="muted">No data yet.</p>
          )}
        </div>
        <div className="card">
          <div className="card-title">Payment Status</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center", justifyContent: "center", height: 220 }}>
            <div style={{
              width: 130, height: 130, borderRadius: "50%",
              border: "14px solid var(--teal-400)",
              borderRightColor: "var(--amber-400)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--text-light)", fontWeight: 700, fontFamily: "var(--font-display)"
            }}>
              {data ? `${data.totalBookings - data.pendingBookings}/${data.totalBookings}` : "—"}
            </div>
            <div style={{ display: "flex", gap: 16, fontSize: 12 }}>
              <span><span style={{ display: "inline-block", width: 10, height: 10, background: "var(--teal-400)", borderRadius: 3, marginRight: 6 }} />Paid</span>
              <span><span style={{ display: "inline-block", width: 10, height: 10, background: "var(--amber-400)", borderRadius: 3, marginRight: 6 }} />Pending ({data?.pendingBookings ?? 0})</span>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
