/**
 * CREATOR CONTROLLER (MVP - Week 1/2)
 * For now we only expose a "ping" endpoint to confirm:
 * - Firebase token verification works
 * - User was synced into Prisma
 * - RBAC is enforcing CREATOR/ADMIN access
 */

function ping(req, res) {
  return res.json({
    ok: true,
    user: req.user, // { id, email, role, firebaseUid }
  });
}

module.exports = { ping };
