import React, { useEffect, useState } from "react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api/client";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get("/bookings").then((res) => setBookings(res.data.bookings));
  }, []);

  return (
    <AdminLayout title="Manage Bookings">
      <div className="card">
        <div className="card-title">{bookings.length} Total Bookings</div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Student</th>
                <th>Seat</th>
                <th>Date</th>
                <th>Time Slot</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td>{b.bookingCode}</td>
                  <td>{b.user?.fullName || "—"}</td>
                  <td>{b.seatNumber}</td>
                  <td>{b.date}</td>
                  <td style={{ fontSize: 11.5 }}>{b.timeSlot}</td>
                  <td>₹{b.amount}</td>
                  <td>
                    <span className={`badge ${b.paymentStatus === "Paid" ? "badge-success" : "badge-warning"}`}>{b.paymentStatus}</span>
                  </td>
                  <td>
                    <span className={`badge ${b.bookingStatus === "Active" ? "badge-info" : b.bookingStatus === "Cancelled" ? "badge-danger" : "badge-success"}`}>
                      {b.bookingStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
