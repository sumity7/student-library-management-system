const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    bookingCode: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    seatNumber: { type: Number, required: true },
    date: { type: String, required: true }, // e.g. "2026-07-10"
    timeSlot: { type: String, required: true }, // e.g. "Afternoon (2 PM - 8 PM)"
    amount: { type: Number, required: true, default: 50 },
    paymentStatus: { type: String, enum: ["Pending", "Paid", "Failed"], default: "Pending" },
    bookingStatus: { type: String, enum: ["Active", "Completed", "Cancelled"], default: "Active" },
    razorpayOrderId: { type: String, default: "" },
    razorpayPaymentId: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
