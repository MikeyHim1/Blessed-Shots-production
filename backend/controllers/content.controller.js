const contentService = require("../services/contentService");
const { validateCreateContent, validateUpdateContent } = require("../utils/validators");

/**
 * Public endpoints: list + detail (PUBLISHED only)
 */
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

/**
 * Creator endpoints: list mine + create draft + update my draft + submit
 */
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
  submit,
};
