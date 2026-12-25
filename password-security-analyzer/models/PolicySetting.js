const mongoose = require("mongoose");

const policySettingSchema = new mongoose.Schema({
  minimumLength: { type: Number, default: 12, min: 6, max: 64 },
  requireUppercase: { type: Boolean, default: true },
  requireLowercase: { type: Boolean, default: true },
  requireNumber: { type: Boolean, default: true },
  requireSymbol: { type: Boolean, default: true },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("PolicySetting", policySettingSchema);
