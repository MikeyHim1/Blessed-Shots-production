const { initFirebaseAdmin } = require("../config/firebaseConfig");

async function verifyFirebaseToken(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;

    if (!token) {
      return res.status(401).json({ error: "UNAUTHORIZED", message: "Missing token" });
    }

    const admin = initFirebaseAdmin();
    const decoded = await admin.auth().verifyIdToken(token);

    req.firebaseUid = decoded.uid;
    req.firebaseEmail = decoded.email || null;

    next();
  } catch (err) {
    return res.status(401).json({ error: "UNAUTHORIZED", message: "Invalid token" });
  }
}

module.exports = { verifyFirebaseToken };
