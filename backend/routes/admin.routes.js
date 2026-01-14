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

// MVP KPI endpoint (counts only, no fancy charts yet)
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

// Change a user role (make creator, revoke creator, etc.)
router.patch(
  "/users/:id/role",
  verifyFirebaseToken,
  attachUser,
  requireRole("ADMIN"),
  adminController.updateUserRole
);

// Approve / reject content (moderation)
router.patch(
  "/content/:id/status",
  verifyFirebaseToken,
  attachUser,
  requireRole("ADMIN"),
  adminController.updateContentStatus
);

module.exports = router;
