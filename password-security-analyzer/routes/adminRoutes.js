const router = require("express").Router();
const User = require("../models/User");
const PolicySetting = require("../models/PolicySetting");
const UsageStat = require("../models/UsageStat");
const { requireAuth, requireAdmin } = require("../middleware/auth");

router.get("/stats", requireAuth, requireAdmin, async (req, res) => {
  const [totalUsers, checkRuns, policyRuns, logins] = await Promise.all([
    User.countDocuments(),
    UsageStat.countDocuments({ eventType: "CHECK_RUN" }),
    UsageStat.countDocuments({ eventType: "POLICY_RUN" }),
    UsageStat.countDocuments({ eventType: "LOGIN" }),
  ]);

  return res.json({ totalUsers, checkRuns, policyRuns, logins });
});

router.put("/policy", requireAuth, requireAdmin, async (req, res) => {
  const { minimumLength, requireUppercase, requireLowercase, requireNumber, requireSymbol } = req.body;
  let policy = await PolicySetting.findOne();
  if (!policy) policy = new PolicySetting();

  if (typeof minimumLength === "number") policy.minimumLength = Math.max(6, Math.min(64, minimumLength));
  if (typeof requireUppercase === "boolean") policy.requireUppercase = requireUppercase;
  if (typeof requireLowercase === "boolean") policy.requireLowercase = requireLowercase;
  if (typeof requireNumber === "boolean") policy.requireNumber = requireNumber;
  if (typeof requireSymbol === "boolean") policy.requireSymbol = requireSymbol;
  policy.updatedAt = new Date();

  await policy.save();
  await UsageStat.create({ eventType: "POLICY_UPDATE" });

  return res.json({ policy });
});

module.exports = router;
