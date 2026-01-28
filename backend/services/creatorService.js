const { prisma } = require("../config/prismaConfig");

/**
 * Creator onboarding rules (MVP)
 * - Any authenticated user can apply (VIEWER/CREATOR/ADMIN)
 * - Apply is idempotent: if creator profile already exists, return it
 * - Creator starts as isApproved=false
 */

async function applyForCreator(userId, payload = {}) {
  //show existing profile if iko
  const existing = await prisma.creator.findUnique({
    where: { userId },
    include: { user: { select: { id: true, email: true, role: true } } },
  });

  if (existing) return existing;

  const payoutPhone = payload.payoutPhone ? String(payload.payoutPhone).trim() : null;
  const payoutName = payload.payoutName ? String(payload.payoutName).trim() : null;

  const created = await prisma.creator.create({
    data: {
      userId,
      isApproved: false,
      payoutPhone,
      payoutName,
    },
    include: { user: { select: { id: true, email: true, role: true } } },
  });

  return created;
}

async function listPendingCreators() {
  return prisma.creator.findMany({
    where: { isApproved: false },
    orderBy: { createdAt: "desc" },
    include: { user: { select: { id: true, email: true, role: true } } },
  });
}

/**
 * Approve a creator:
 * - Sets creator.isApproved = true
 * - Optional but recommended: ensure user role becomes CREATOR (unless ADMIN)
 */
async function approveCreator(creatorId) {
  // Load creator + user
  const creator = await prisma.creator.findUnique({
    where: { id: creatorId },
    include: { user: { select: { id: true, role: true, email: true } } },
  });

  if (!creator) return null;

  const updatedCreator = await prisma.creator.update({
    where: { id: creatorId },
    data: { isApproved: true },
    include: { user: { select: { id: true, email: true, role: true } } },
  });

  // Promote role if user is not ADMIN or CREATOR already
  if (creator.user.role !== "ADMIN" && creator.user.role !== "CREATOR") {
    await prisma.user.update({
      where: { id: creator.user.id },
      data: { role: "CREATOR" },
    });
  }

  // Re-fetch to return accurate role after promotion
  return prisma.creator.findUnique({
    where: { id: creatorId },
    include: { user: { select: { id: true, email: true, role: true } } },
  });
}

module.exports = {
  applyForCreator,
  listPendingCreators,
  approveCreator,
};
