const { prisma } = require("../config/prismaConfig");

/**
 * CONTENT VISIBILITY RULES (MVP)
 * - Public: PUBLISHED only
 * - Creator: can see/manage own content (any status)
 * - Admin: can see everything (handled via admin routes later)
 */

function ensureMediaSource(payload) {
  const hasVimeoId =
    typeof payload?.vimeoId === "string" && payload.vimeoId.trim() !== "";
  const hasVideoUrl =
    typeof payload?.videoUrl === "string" && payload.videoUrl.trim() !== "";

  const hasSource = hasVimeoId || hasVideoUrl;

  if (!hasSource) {
    const err = new Error("MISSING_MEDIA_SOURCE");
    err.statusCode = 400;
    throw err;
  }
}

async function listPublishedContent() {
  return prisma.content.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      slug: true,
      title: true,
      description: true,
      type: true,
      priceKES: true,
      access: true,
      status: true,
      vimeoId: true,
      videoUrl: true,
      createdAt: true,
      creator: { select: { id: true, email: true } },
    },
  });
}

async function getPublishedContentBySlug(slug) {
  return prisma.content.findFirst({
    where: { slug, status: "PUBLISHED" },
    select: {
      id: true,
      slug: true,
      title: true,
      description: true,
      type: true,
      priceKES: true,
      access: true,
      status: true,
      vimeoId: true,
      videoUrl: true,
      createdAt: true,
      creator: { select: { id: true, email: true } },
    },
  });
}

async function listMyContent(userId) {
  return prisma.content.findMany({
    where: { creatorId: userId },
    orderBy: { createdAt: "desc" },
  });
}

async function createDraftContent(userId, payload) {
  const { slug, title, description, type, priceKES, access, vimeoId, videoUrl } =
    payload;

  // IMPORTANT (MVP UX):
  // Do NOT require a media source at draft creation time.
  // Creators can save draft metadata first, then add Vimeo/video URL later.

  return prisma.content.create({
    data: {
      slug,
      title,
      description: description || null,
      type,
      priceKES,
      access,
      status: "DRAFT",
      vimeoId: vimeoId || null,
      videoUrl: videoUrl || null,
      creatorId: userId,
    },
  });
}

async function updateMyDraftContent(userId, contentId, payload) {
  const existing = await prisma.content.findFirst({
    where: { id: contentId, creatorId: userId },
  });
  if (!existing) return null;

  if (!["DRAFT", "REJECTED"].includes(existing.status)) {
    const err = new Error("CONTENT_NOT_EDITABLE_IN_THIS_STATUS");
    err.statusCode = 409;
    throw err;
  }

  const { slug, title, description, type, priceKES, access, vimeoId, videoUrl } =
    payload;

  return prisma.content.update({
    where: { id: contentId },
    data: {
      ...(slug !== undefined ? { slug } : {}),
      ...(title !== undefined ? { title } : {}),
      ...(description !== undefined ? { description } : {}),
      ...(type !== undefined ? { type } : {}),
      ...(priceKES !== undefined ? { priceKES } : {}),
      ...(access !== undefined ? { access } : {}),
      ...(vimeoId !== undefined ? { vimeoId } : {}),
      ...(videoUrl !== undefined ? { videoUrl } : {}),
    },
  });
}

async function submitForReview(userId, contentId) {
  const existing = await prisma.content.findFirst({
    where: { id: contentId, creatorId: userId },
  });
  if (!existing) return null;

  if (existing.status !== "DRAFT" && existing.status !== "REJECTED") {
    const err = new Error("ONLY_DRAFT_OR_REJECTED_CAN_SUBMIT");
    err.statusCode = 409;
    throw err;
  }

  ensureMediaSource(existing);

  return prisma.content.update({
    where: { id: contentId },
    data: { status: "PENDING_REVIEW" },
  });
}

module.exports = {
  listPublishedContent,
  getPublishedContentBySlug,
  listMyContent,
  createDraftContent,
  updateMyDraftContent,
  submitForReview,
};
