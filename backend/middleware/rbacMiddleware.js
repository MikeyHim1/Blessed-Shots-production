const { prisma } = require("../config/prismaConfig");

async function attachUser(req, res, next) {
  try {
    const firebaseUid = req.firebaseUid;
    if (!firebaseUid) {
      return res.status(401).json({ error: "MISSING_IDENTITY" });
    }

    const user = await prisma.user.findUnique({
      where: { firebaseUid },
      select: { id: true, email: true, role: true, firebaseUid: true },
    });

    if (!user) {
      return res.status(401).json({
        error: "USER_NOT_SYNCED",
        message: "Call POST /auth/sync once after Firebase login.",
      });
    }

    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
}

function requireRole(...allowedRoles) {
  return function (req, res, next) {
    const role = req.user?.role;

    if (!role) {
      return res.status(401).json({ error: "UNAUTHENTICATED" });
    }

    if (!allowedRoles.includes(role)) {
      return res.status(403).json({
        error: "FORBIDDEN",
        message: `Requires one of: ${allowedRoles.join(", ")}`,
      });
    }

    next();
  };
}

module.exports = { attachUser, requireRole };
