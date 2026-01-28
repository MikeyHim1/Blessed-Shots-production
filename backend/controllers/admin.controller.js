// backend/controllers/admin.controller.js
const { prisma } = require("../config/prismaConfig");
const creatorService = require("../services/creatorService");

/**
 * GET /admin/kpis
 * Admin KPI summary (counts + revenue sums)
 */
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

/**
 * GET /admin/users
 * Admin user list for user management UI
 */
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

/**
 * PATCH /admin/users/:id/role
 * Admin role change (ADMIN/CREATOR/VIEWER)
 * Note: If role becomes CREATOR, ensure creator profile exists (not approved by default).
 */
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

    // If admin manually sets someone to CREATOR, ensure Creator record exists.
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
 * GET /admin/creators/pending
 * Lists creator applications awaiting approval
 */
async function listPendingCreators(req, res, next) {
  try {
    const creators = await creatorService.listPendingCreators();
    res.json({ creators });
  } catch (err) {
    next(err);
  }
}

/**
 * PATCH /admin/creators/:id/approve
 * Approves a creator application + optionally promotes role to CREATOR
 */
async function approveCreator(req, res, next) {
  try {
    const creatorId = req.params.id;
    const creator = await creatorService.approveCreator(creatorId);

    if (!creator) {
      return res.status(404).json({ error: "CREATOR_NOT_FOUND" });
    }

    res.json({ creator });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /admin/content/pending
 * Admin queue: content waiting moderation
 */
async function listPendingContent(req, res, next) {
  try {
    const items = await prisma.content.findMany({
      where: { status: "PENDING_REVIEW" },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        slug: true,
        title: true,
        type: true,
        access: true,
        priceKES: true,
        status: true,
        vimeoId: true,
        videoUrl: true,
        createdAt: true,
        creator: { select: { id: true, email: true } },
      },
    });

    res.json({ items });
  } catch (err) {
    next(err);
  }
}

/**
 * PATCH /admin/content/:id/status
 * Moderation rules:
 * - Admin can only set: PUBLISHED, REJECTED, ARCHIVED
 * - PUBLISHED/REJECTED only allowed when current status is PENDING_REVIEW
 * - ARCHIVED only allowed when current status is PUBLISHED or REJECTED
 */
async function updateContentStatus(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowed = ["PUBLISHED", "REJECTED", "ARCHIVED"];
    if (!allowed.includes(status)) {
      return res.status(400).json({
        error: "INVALID_STATUS",
        message: `Admin can only set: ${allowed.join(", ")}`,
      });
    }

    const existing = await prisma.content.findUnique({
      where: { id },
      select: { id: true, status: true, title: true, slug: true },
    });

    if (!existing) {
      return res.status(404).json({ error: "CONTENT_NOT_FOUND" });
    }

    // Transition rules
    if (status === "PUBLISHED" || status === "REJECTED") {
      if (existing.status !== "PENDING_REVIEW") {
        return res.status(409).json({
          error: "INVALID_TRANSITION",
          message: `Only PENDING_REVIEW content can be ${status}. Current: ${existing.status}`,
        });
      }
    }

    if (status === "ARCHIVED") {
      if (!["PUBLISHED", "REJECTED"].includes(existing.status)) {
        return res.status(409).json({
          error: "INVALID_TRANSITION",
          message: `Only PUBLISHED or REJECTED can be ARCHIVED. Current: ${existing.status}`,
        });
      }
    }

    const updated = await prisma.content.update({
      where: { id },
      data: { status },
      select: { id: true, title: true, status: true, slug: true },
    });

    res.json({ content: updated });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getKpis,
  listUsers,
  updateUserRole,
  listPendingCreators,
  approveCreator,
  listPendingContent,
  updateContentStatus,
};
