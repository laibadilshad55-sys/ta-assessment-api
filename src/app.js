const express = require("express");
const cors = require("cors");
const reviewerRoutes = require("./routes/reviewer.routes");
const candidateRoutes = require("./routes/candidate.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/candidate", candidateRoutes);
app.use("/api/reviewer", reviewerRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "TechAbout Assessment API Running 🚀",
  });
});

module.exports = app;