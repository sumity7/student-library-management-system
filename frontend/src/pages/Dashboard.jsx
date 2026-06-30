import React, { useEffect, useState } from "react";
import StudentLayout from "../components/StudentLayout";
import { useAuth } from "../context/AuthContext";
import api from "../api/client";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user } = useAuth();
  const [todayBooking, setTodayBooking] = useState(null);
  const [bookingsCount, setBookingsCount] = useState(0);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [todayRes, bookingsRes, annRes] = await Promise.all([
          api.get("/bookings/today/summary"),
          api.get("/bookings/my"),
          api.get("/announcements"),
        ]);
        setTodayBooking(todayRes.data.booking);
        setBookingsCount(bookingsRes.data.bookings.length);
        setAnnouncements(annRes.data.announcements.slice(0, 4));
      } catch (e) {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <StudentLayout title={`Welcome, ${user?.fullName?.split(" ")[0] || "Student"} 👋`}>
      <p className="muted mb-12">Here's your library overview</p>

      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-label">My Bookings</div>
          <div className="stat-value accent-blue">{bookingsCount}</div>
          <div className="muted" style={{ fontSize: 12 }}>Total bookings</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Available Seats</div>
          <div className="stat-value accent-teal">72 / 100</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Payments</div>
          <div className="stat-value accent-amber">₹{todayBooking?.amount || 0}</div>
          <div className="muted" style={{ fontSize: 12 }}>Total Paid</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Membership</div>
          <div className="stat-value">{user?.membership || "Free"}</div>
          <div className="muted" style={{ fontSize: 12 }}>{user?.membershipActive ? "Active" : "Inactive"}</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 16 }}>
        <div className="card">
          <div className="flex-between" style={{ marginBottom: 14 }}>
            <div className="card-title" style={{ margin: 0 }}>Today's Booking</div>
            <Link to="/book-seat" className="btn btn-primary btn-sm">Book Seat</Link>
          </div>
          {loading ? (
            <p className="muted">Loading...</p>
          ) : todayBooking ? (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Seat Number</th>
                    <th>Time Slot</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{todayBooking.seatNumber}</td>
                    <td>{todayBooking.timeSlot}</td>
                    <td>{todayBooking.date}</td>
                    <td>
                      <span className={`badge ${todayBooking.paymentStatus === "Paid" ? "badge-success" : "badge-warning"}`}>
                        {todayBooking.paymentStatus === "Paid" ? "Paid" : "Pending"}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">No booking for today yet. <Link to="/book-seat" style={{ color: "var(--blue-500)" }}>Book a seat now</Link></div>
          )}
        </div>

        <div className="card">
          <div className="card-title">Announcements</div>
          {announcements.length === 0 ? (
            <p className="muted">No announcements yet.</p>
          ) : (
            announcements.map((a) => (
              <div key={a._id} style={{ padding: "10px 0", borderBottom: "1px solid var(--border-soft)" }}>
                <div style={{ color: "var(--text-light)", fontSize: 13, fontWeight: 600 }}>
                  {a.type === "alert" ? "🔴" : a.type === "success" ? "🟢" : "🔵"} {a.title}
                </div>
                <div className="muted" style={{ fontSize: 11.5, marginTop: 3 }}>{a.date}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </StudentLayout>
  );
}
