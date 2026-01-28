// backend/routes/admin.routes.js
const router = require("express").Router();

const { verifyFirebaseToken } = require("../middleware/authMiddleware");
const { attachUser, requireRole } = require("../middleware/rbacMiddleware");
const adminController = require("../controllers/admin.controller");

/**
 * ADMIN ROUTES (MVP)
 * All admin endpoints MUST pass through:
 * verifyFirebaseToken -> attachUser -> requireRole("ADMIN")
 */

// Health check for admin auth
router.get(
  "/ping",
  verifyFirebaseToken,
  attachUser,
  requireRole("ADMIN"),
  (req, res) => {
    res.json({ ok: true, admin: req.user });
  }
);

// KPI endpoint (counts only)
router.get(
  "/kpis",
  verifyFirebaseToken,
  attachUser,
  requireRole("ADMIN"),
  adminController.getKpis
);

// List users (for admin user management UI)
router.get(
  "/users",
  verifyFirebaseToken,
  attachUser,
  requireRole("ADMIN"),
  adminController.listUsers
);

// List creators pending approval
router.get(
  "/creators/pending",
  verifyFirebaseToken,
  attachUser,
  requireRole("ADMIN"),
  adminController.listPendingCreators
);

// Approve a creator
router.patch(
  "/creators/:id/approve",
  verifyFirebaseToken,
  attachUser,
  requireRole("ADMIN"),
  adminController.approveCreator
);

// List content pending moderation ✅ NEW
router.get(
  "/content/pending",
  verifyFirebaseToken,
  attachUser,
  requireRole("ADMIN"),
  adminController.listPendingContent
);

// Approve / reject / archive content (moderation)
router.patch(
  "/content/:id/status",
  verifyFirebaseToken,
  attachUser,
  requireRole("ADMIN"),
  adminController.updateContentStatus
);

// Change a user role (make creator, revoke creator, etc.)
router.patch(
  "/users/:id/role",
  verifyFirebaseToken,
  attachUser,
  requireRole("ADMIN"),
  adminController.updateUserRole
);

module.exports = router;
