const router = require("express").Router();

const { verifyFirebaseToken } = require("../middleware/authMiddleware");
const { attachUser, requireRole } = require("../middleware/rbacMiddleware");
const { requireApprovedCreator } = require("../middleware/creatorApproved");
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
  requireApprovedCreator,
  contentController.createDraft
);

router.patch(
  "/me/:id",
  verifyFirebaseToken,
  attachUser,
  requireRole("CREATOR", "ADMIN"),
  requireApprovedCreator,
  contentController.updateMine
);

router.delete(
  "/me/:id",
  verifyFirebaseToken,
  attachUser,
  requireRole("CREATOR", "ADMIN"),
  requireApprovedCreator,
  contentController.deleteMine
);

router.post(
  "/me/:id/submit",
  verifyFirebaseToken,
  attachUser,
  requireRole("CREATOR", "ADMIN"),
  requireApprovedCreator,
  contentController.submit
);

//public 
router.get("/", contentController.listPublic);
router.get("/:slug", contentController.getPublicBySlug);

module.exports = router;
