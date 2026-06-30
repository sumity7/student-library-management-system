const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const { protect } = require("../middleware/auth");

const router = express.Router();

// @route PUT /api/profile
router.put("/", protect, async (req, res) => {
  try {
    const { fullName, phone, college, course, password } = req.body;
    const user = await User.findById(req.user._id);

    if (fullName) user.fullName = fullName;
    if (phone) user.phone = phone;
    if (college !== undefined) user.college = college;
    if (course !== undefined) user.course = course;
    if (password) user.password = await bcrypt.hash(password, 10);

    await user.save();
    const { password: _pw, ...safeUser } = user.toObject();
    res.json({ user: safeUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
