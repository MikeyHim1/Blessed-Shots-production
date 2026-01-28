const router = require("express").Router();

const { verifyFirebaseToken } = require("../middleware/authMiddleware");
const { attachUser, requireRole } = require("../middleware/rbacMiddleware");
const creatorsController = require("../controllers/creators.controller");

/**
 * CREATOR ROUTES (MVP)
 * - POST /creators/apply: any authenticated user can apply
 * - GET /creators/ping: creator/admin only (debug endpoint)
 */

router.post("/apply", verifyFirebaseToken, attachUser, creatorsController.apply);

router.get(
  "/ping",
  verifyFirebaseToken,
  attachUser,
  requireRole("CREATOR", "ADMIN"),
  creatorsController.ping
);

module.exports = router;
