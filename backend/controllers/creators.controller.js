const creatorService = require("../services/creatorService");

/**
 * CREATOR CONTROLLER (MVP)
 * - ping: confirm auth + attachUser + RBAC works
 * - apply: authenticated users can apply to become creators (idempotent)
 */

function ping(req, res) {
  return res.json({
    ok: true,
    user: req.user,
  });
}
// POST /creators/apply
async function apply(req, res, next) {
  try {
    const creator = await creatorService.applyForCreator(req.user.id, req.body);
    return res.status(201).json({ creator });
  } catch (err) {
    next(err);
  }
}

module.exports = { ping, apply };
