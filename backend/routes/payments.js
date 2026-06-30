const express = require("express");
const crypto = require("crypto");
const Razorpay = require("razorpay");
const Booking = require("../models/Booking");
const { protect } = require("../middleware/auth");

const router = express.Router();

const getRazorpayInstance = () =>
  new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

// @route POST /api/payments/create-order
// body: { bookingId }
router.post("/create-order", protect, async (req, res) => {
  try {
    const { bookingId } = req.body;
    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }
    if (booking.paymentStatus === "Paid") {
      return res.status(400).json({ message: "Booking already paid" });
    }

    const instance = getRazorpayInstance();
    const order = await instance.orders.create({
      amount: booking.amount * 100, // paise
      currency: "INR",
      receipt: booking.bookingCode,
      notes: { bookingId: booking._id.toString() },
    });

    booking.razorpayOrderId = order.id;
    await booking.save();

    res.json({
      order,
      keyId: process.env.RAZORPAY_KEY_ID,
      booking,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || "Failed to create Razorpay order" });
  }
});

// @route POST /api/payments/verify
// body: { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId }
router.post("/verify", protect, async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = req.body;

    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(sign)
      .digest("hex");

    if (expectedSign !== razorpay_signature) {
      return res.status(400).json({ message: "Payment verification failed" });
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    booking.paymentStatus = "Paid";
    booking.razorpayPaymentId = razorpay_payment_id;
    await booking.save();

    res.json({ message: "Payment verified successfully", booking });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
