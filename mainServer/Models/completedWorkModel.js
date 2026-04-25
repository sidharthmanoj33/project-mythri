const mongoose = require("mongoose");

const completedWorkSchema = new mongoose.Schema({
  workName: { type: String, required: true }, // Changed from workId to workName
  completionDate: { type: Date, required: true },
  additionalDescription: { type: String },
  workImages: [{ type: String }],
});

const CompletedWork = mongoose.model("CompletedWork", completedWorkSchema);
module.exports = CompletedWork;
