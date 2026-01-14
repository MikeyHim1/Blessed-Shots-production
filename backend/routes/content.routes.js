// backend/routes/content.routes.js
const router = require("express").Router();

const { verifyFirebaseToken } = require("../middleware/authMiddleware");
const { attachUser, requireRole } = require("../middleware/rbacMiddleware");
const contentController = require("../controllers/content.controller");

/**
 * CREATOR
 */
router.get(
  "/me/list",
  verifyFirebaseToken,
  attachUser,
  requireRole("CREATOR", "ADMIN"),
  contentController.listMine
);

router.post(
  "/me",
  verifyFirebaseToken,
  attachUser,
  requireRole("CREATOR", "ADMIN"),
  contentController.createDraft
);

router.patch(
  "/me/:id",
  verifyFirebaseToken,
  attachUser,
  requireRole("CREATOR", "ADMIN"),
  contentController.updateMine
);

router.post(
  "/me/:id/submit",
  verifyFirebaseToken,
  attachUser,
  requireRole("CREATOR", "ADMIN"),
  contentController.submit
);

//public 
router.get("/", contentController.listPublic);
router.get("/:slug", contentController.getPublicBySlug);

module.exports = router;
