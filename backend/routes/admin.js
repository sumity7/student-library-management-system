const express = require("express");
const User = require("../models/User");
const Book = require("../models/Book");
const Booking = require("../models/Booking");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();
router.use(protect, adminOnly);

// @route GET /api/admin/dashboard
router.get("/dashboard", async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: "student" });
    const totalBookings = await Booking.countDocuments();
    const totalBooks = await Book.countDocuments();
    const paidBookings = await Booking.find({ paymentStatus: "Paid" });
    const totalRevenue = paidBookings.reduce((sum, b) => sum + b.amount, 0);

    // Monthly bookings (last 7 days, count by weekday label) - simple aggregation
    const bookings = await Booking.find().sort({ createdAt: -1 }).limit(500);
    const dayCounts = {};
    bookings.forEach((b) => {
      const d = new Date(b.createdAt);
      const label = d.toLocaleDateString("en-US", { weekday: "short" });
      dayCounts[label] = (dayCounts[label] || 0) + 1;
    });

    // Membership distribution for pie chart
    const membershipAgg = await User.aggregate([
      { $match: { role: "student" } },
      { $group: { _id: "$membership", count: { $sum: 1 } } },
    ]);

    res.json({
      totalStudents,
      totalBookings,
      totalBooks,
      totalRevenue,
      dayCounts,
      membershipAgg,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route GET /api/admin/students
router.get("/students", async (req, res) => {
  try {
    const students = await User.find({ role: "student" }).select("-password").sort({ createdAt: -1 });
    res.json({ students });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route PUT /api/admin/students/:id
router.put("/students/:id", async (req, res) => {
  try {
    const { membership, membershipActive } = req.body;
    const update = {};
    if (membership) update.membership = membership;
    if (membershipActive !== undefined) update.membershipActive = membershipActive;
    const student = await User.findByIdAndUpdate(req.params.id, update, { new: true }).select("-password");
    res.json({ student });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route DELETE /api/admin/students/:id
router.delete("/students/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Student removed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route GET /api/admin/reports
router.get("/reports", async (req, res) => {
  try {
    const totalBookings = await Booking.countDocuments();
    const paidBookings = await Booking.find({ paymentStatus: "Paid" });
    const pendingBookings = await Booking.countDocuments({ paymentStatus: "Pending" });
    const totalIncome = paidBookings.reduce((sum, b) => sum + b.amount, 0);

    const today = new Date().toISOString().slice(0, 10);
    const todaysIncome = paidBookings
      .filter((b) => b.date === today)
      .reduce((sum, b) => sum + b.amount, 0);

    const thisMonth = new Date().getMonth();
    const monthlyIncome = paidBookings
      .filter((b) => new Date(b.createdAt).getMonth() === thisMonth)
      .reduce((sum, b) => sum + b.amount, 0);

    const totalSeats = 30;
    const occupancyRate = totalBookings
      ? Math.round((paidBookings.length / (totalSeats * 30)) * 100)
      : 0;

    res.json({
      todaysIncome,
      monthlyIncome,
      totalIncome,
      totalBookings,
      pendingBookings,
      occupancyRate: Math.min(occupancyRate, 100),
      recentBookings: await Booking.find().populate("user", "fullName").sort({ createdAt: -1 }).limit(10),
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
