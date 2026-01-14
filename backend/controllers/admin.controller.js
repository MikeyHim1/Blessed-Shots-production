const { prisma } = require("../config/prismaConfig");

async function getKpis(req, res, next) {
  try {
    const [usersCount, creatorsCount, contentCount, txCount] = await Promise.all([
      prisma.user.count(),
      prisma.creator.count(),
      prisma.content.count(),
      prisma.transaction.count(),
    ]);

    const txAgg = await prisma.transaction.aggregate({
      _sum: {
        amountKES: true,
        platformFeeKES: true,
        creatorEarningKES: true,
      },
      where: { status: "SUCCESS" },
    });

    res.json({
      kpis: {
        usersCount,
        creatorsCount,
        contentCount,
        txCount,
        revenue: {
          grossKES: txAgg._sum.amountKES || 0,
          platformKES: txAgg._sum.platformFeeKES || 0,
          creatorsKES: txAgg._sum.creatorEarningKES || 0,
        },
      },
    });
  } catch (err) {
    next(err);
  }
}

async function listUsers(req, res, next) {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        email: true,
        role: true,
        firebaseUid: true,
        createdAt: true,
      },
    });

    res.json({ users });
  } catch (err) {
    next(err);
  }
}

async function updateUserRole(req, res, next) {
  try {
    const { id } = req.params;
    const { role } = req.body;

    const allowed = ["ADMIN", "CREATOR", "VIEWER"];
    if (!allowed.includes(role)) {
      return res.status(400).json({ error: "INVALID_ROLE" });
    }

    const user = await prisma.user.update({
      where: { id },
      data: { role },
      select: { id: true, email: true, role: true },
    });

    if (role === "CREATOR") {
      await prisma.creator.upsert({
        where: { userId: id },
        update: {},
        create: { userId: id, isApproved: false },
      });
    }

    res.json({ user });
  } catch (err) {
    next(err);
  }
}

/**
 * updateContentStatus (MVP)
 * Used by Admin > ContentModeration.
 */
async function updateContentStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowed = ["DRAFT", "PENDING_REVIEW", "PUBLISHED", "REJECTED", "ARCHIVED"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ error: "INVALID_STATUS" });
    }

    const content = await prisma.content.update({
      where: { id },
      data: { status },
      select: { id: true, title: true, status: true, slug: true },
    });

    res.json({ content });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getKpis,
  listUsers,
  updateUserRole,
  updateContentStatus,
};
