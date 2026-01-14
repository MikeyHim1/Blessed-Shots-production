const router = require("express").Router();
const { verifyFirebaseToken } = require("../middleware/authMiddleware");
const { attachUser } = require("../middleware/rbacMiddleware");
const authController = require("../controllers/auth.controller");

router.post("/sync", verifyFirebaseToken, authController.syncMe);

// Recommended: easy way for frontend to fetch role/permissions
router.get("/me", verifyFirebaseToken, attachUser, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
