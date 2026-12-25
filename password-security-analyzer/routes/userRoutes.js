const router = require("express").Router();
const User = require("../models/User");
const { requireAuth } = require("../middleware/auth");

router.get("/profile", requireAuth, async (req, res) => {
  const user = await User.findById(req.user.sub).select("_id name email role createdAt");
  if (!user) return res.status(404).json({ error: "User not found" });
  return res.json({ user });
});

module.exports = router;
