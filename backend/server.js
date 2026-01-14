const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth.routes");
const adminRoutes = require("./routes/admin.routes");
const creatorRoutes = require("./routes/creators.routes");
const contentRoutes = require("./routes/content.routes");


//error handler middleware
const { errorHandler } = require("./middleware/errorHandler");

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true }));

//auth routes
app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/creators", creatorRoutes);
app.use("/content", contentRoutes);

//error handler middleware (should be last middleware)
app.use(errorHandler);

app.listen(process.env.PORT || 5050, () => {
  console.log(`API running on port ${process.env.PORT || 5050}`);
});
