const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { verifyFirebaseToken } = require("./middleware/authMiddleware");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true }));

app.get("/auth/ping", verifyFirebaseToken, (req, res) => {
  res.json({ ok: true, uid: req.firebaseUid, email: req.firebaseEmail });
});

app.listen(process.env.PORT || 5000, () => {
  console.log(`API running on port ${process.env.PORT || 5000}`);
});
