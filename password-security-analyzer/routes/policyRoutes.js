const router = require("express").Router();
const PolicySetting = require("../models/PolicySetting");
const UsageStat = require("../models/UsageStat");

router.get("/", async (req, res) => {
  let policy = await PolicySetting.findOne();
  if (!policy) policy = await PolicySetting.create({});
  return res.json({ policy });
});

router.post("/event", async (req, res) => {
  const { eventType } = req.body;
  if (!["CHECK_RUN", "POLICY_RUN"].includes(eventType)) {
    return res.status(400).json({ error: "Invalid aggregate event type" });
  }
  await UsageStat.create({ eventType });
  return res.json({ ok: true });
});

module.exports = router;
