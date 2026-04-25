const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  address: { type: String, required: true },
  phone: {
    type: String,
    required: true,
    match: [/^\d{10}$/, "Invalid phone number! Must be 10 digits."],
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format!"],
  },
  password: { type: String, required: true },
  profilePhoto: { type: String, default: "" }, // ✅ Profile photo field
  isAdmin: { type: Boolean, default: false },
  acceptedWorks: { type: [mongoose.Schema.Types.ObjectId], ref: "Work", default: [] }, // ✅ Stores accepted work IDs
  points: { type: Number, default: 0 }, // ✅ Points earned by the user
  completedWork: { type: Number, default: 0 }, // ✅ Number of completed works
  completedWorks: [{ type: mongoose.Schema.Types.ObjectId, ref: "Work" }]
});

const User = mongoose.model("User", userSchema);
module.exports = User;
