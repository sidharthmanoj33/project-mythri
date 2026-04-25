const mongoose = require("mongoose");

const WorkRegistrationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, 
  workId: { type: mongoose.Schema.Types.ObjectId, ref: "Work", required: true }, 
  userName: { type: String, required: true },
  experience: { type: String }, 
  status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending" }, 
  acceptedAt: { type: Date }, 
  points: { type: Number, default: 0 }, 
  pointsGiven: { type: Boolean, default: false } // ✅ Prevents duplicate points
});

module.exports = mongoose.model("WorkRegistration", WorkRegistrationSchema);
