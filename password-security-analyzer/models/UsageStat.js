const mongoose = require("mongoose");

const usageStatSchema = new mongoose.Schema({
  eventType: {
    type: String,
    enum: ["REGISTER", "LOGIN", "CHECK_RUN", "POLICY_RUN", "POLICY_UPDATE"],
    required: true,
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("UsageStat", usageStatSchema);
