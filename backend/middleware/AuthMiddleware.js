const { initFirebaseAdmin } = require("../config/firebaseConfig");

async function verifyFirebaseToken(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const match = header.match(/^Bearer (.+)$/);
    if (!match) return res.status(401).json({ error: "MISSING_AUTH" });

    const token = match[1];
    const admin = initFirebaseAdmin();

    const decoded = await admin.auth().verifyIdToken(token);

    req.firebaseUid = decoded.uid;
    req.firebaseEmail = decoded.email || null;

    if (!req.firebaseEmail) {
      // Email is normally present for email/password + google sign-in
      return res.status(400).json({ error: "EMAIL_NOT_PRESENT_ON_TOKEN" });
    }

    next();
  } catch (err) {
    return res.status(401).json({ error: "INVALID_TOKEN", message: err.message });
  }
}

module.exports = { verifyFirebaseToken };
