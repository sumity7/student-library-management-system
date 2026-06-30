const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true },
    college: { type: String, default: "" },
    course: { type: String, default: "" },
    password: { type: String, required: true },
    role: { type: String, enum: ["student", "admin"], default: "student" },
    membership: { type: String, enum: ["Free", "Standard", "Premium"], default: "Free" },
    membershipActive: { type: Boolean, default: false },
    avatar: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
