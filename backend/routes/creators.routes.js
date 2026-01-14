const router = require("express").Router();

const { verifyFirebaseToken } = require("../middleware/authMiddleware");
const { attachUser, requireRole } = require("../middleware/rbacMiddleware");
const creatorsController = require("../controllers/creators.controller");

router.get(
  "/ping",
  verifyFirebaseToken,
  attachUser,
  requireRole("CREATOR", "ADMIN"),
  creatorsController.ping
);

module.exports = router;
