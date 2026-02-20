const contentService = require("../services/contentService");
const { validateCreateContent, validateUpdateContent } = require("../utils/validators");
const { prisma } = require("../config/prismaConfig");

//public endpoints (published pekee)
async function listPublic(req, res, next) {
  try {
    const items = await contentService.listPublishedContent();
    res.json({ items });
  } catch (err) {
    next(err);
  }
}

async function getPublicBySlug(req, res, next) {
  try {
    const { slug } = req.params;
    const item = await contentService.getPublishedContentBySlug(slug);
    if (!item) return res.status(404).json({ error: "NOT_FOUND" });
    res.json({ item });
  } catch (err) {
    next(err);
  }
}

//creator endpoints (listmine, create, update, delete & submit)
async function listMine(req, res, next) {
  try {
    const items = await contentService.listMyContent(req.user.id);
    res.json({ items });
  } catch (err) {
    next(err);
  }
}

async function createDraft(req, res, next) {
  try {
    const cleaned = validateCreateContent(req.body);
    const item = await contentService.createDraftContent(req.user.id, cleaned);
    res.status(201).json({ item });
  } catch (err) {
    next(err);
  }
}

async function updateMine(req, res, next) {
  try {
    const { id } = req.params;
    const cleaned = validateUpdateContent(req.body);
    const item = await contentService.updateMyDraftContent(req.user.id, id, cleaned);
    if (!item) return res.status(404).json({ error: "NOT_FOUND" });
    res.json({ item });
  } catch (err) {
    next(err);
  }
}

async function deleteMine(req, res, next) {
  try {
    const { id } = req.params;
    
    // FIXED: Include creator relationship to properly check ownership
    const existing = await prisma.content.findUnique({
      where: { id },
      select: { 
        id: true, 
        creatorId: true, 
        status: true, 
        title: true 
      },
    });

    if (!existing) {
      return res.status(404).json({ error: "CONTENT_NOT_FOUND" });
    }

    // FIXED: Check if content.creatorId matches req.user.id directly
    // Content.creatorId points to User.id, so we compare directly
    if (existing.creatorId !== req.user.id) {
      return res.status(403).json({ 
        error: "NOT_YOUR_CONTENT",
        message: "You can only delete your own content"
      });
    }

    // Only allow deletion of DRAFT or REJECTED content
    if (existing.status !== "DRAFT" && existing.status !== "REJECTED") {
      return res.status(409).json({
        error: "INVALID_STATUS",
        message: `Can only delete DRAFT or REJECTED content. Current: ${existing.status}`,
      });
    }

    // Delete the content
    await prisma.content.delete({
      where: { id },
    });

    res.json({ 
      success: true,
      message: `Content "${existing.title}" deleted successfully`,
    });
  } catch (err) {
    next(err);
  }
}

async function submit(req, res, next) {
  try {
    const { id } = req.params;
    const item = await contentService.submitForReview(req.user.id, id);
    if (!item) return res.status(404).json({ error: "NOT_FOUND" });
    res.json({ item });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listPublic,
  getPublicBySlug,
  listMine,
  createDraft,
  updateMine,
  deleteMine,
  submit,
};