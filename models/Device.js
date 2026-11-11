const mongoose = require("mongoose");

const deviceSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    customerName: { type: String, required: true },
    phone: { type: String, required: true },
    deviceType: { type: String, required: true },
    problem: { type: String, default: "" },
    cost: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["received", "inspecting", "repaired", "delivered"],
      default: "received",
    },
    priority: {
      type: String,
      enum: ["normal", "high", "urgent"],
      default: "normal",
    },
    accessories: { type: [String], default: ["بدون ملحقات"] },
    techNotes: { type: String, default: "" },
    date: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Device", deviceSchema);
