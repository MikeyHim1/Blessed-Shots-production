const { prisma } = require("../config/prismaConfig");

async function requireApprovedCreator(req, res, next) {
  try {
    // ADMIN bypasses creator approval
    if (req.user?.role === "ADMIN") return next();

    const creator = await prisma.creator.findUnique({
      where: { userId: req.user.id },
      select: { isApproved: true },
    });

    if (!creator) {
      return res.status(403).json({
        error: "NOT_A_CREATOR",
        message: "Apply first: POST /creators/apply",
      });
    }

    if (!creator.isApproved) {
      return res.status(403).json({
        error: "CREATOR_NOT_APPROVED",
        message: "Your creator application is pending admin approval.",
      });
    }

    return next();
  } catch (err) {
    return next(err);
  }
}

module.exports = { requireApprovedCreator };
