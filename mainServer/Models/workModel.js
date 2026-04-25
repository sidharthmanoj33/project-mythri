const mongoose = require("mongoose");

const workSchema = new mongoose.Schema({
  workName: { type: String, required: true },
  workPlace: { type: String, required: true },
  workType: { type: String, required: true },
  description: { type: String },
   workStatus: { type: String, enum: ["ongoing", "completed"], default: "ongoing" } 
});

const Work = mongoose.model("Work", workSchema);
module.exports = Work;
