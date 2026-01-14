const { prisma } = require("../config/prismaConfig");

async function syncMe(req, res, next) {
  try {
    const firebaseUid = req.firebaseUid;
    const email = req.firebaseEmail;

    if (!firebaseUid || !email) {
      return res.status(400).json({ error: "MISSING_IDENTITY" });
    }

    const user = await prisma.user.upsert({
      where: { firebaseUid },
      update: { email },
      create: { firebaseUid, email }, // role defaults to VIEWER in schema
      select: { id: true, email: true, role: true, firebaseUid: true },
    });

    res.json({ user });
  } catch (err) {
    next(err);
  }
}

module.exports = { syncMe };
