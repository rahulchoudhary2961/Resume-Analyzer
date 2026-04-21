require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const aiService = require("./services/aiService");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/mydatabase";
const CORS_ORIGIN = process.env.CORS_ORIGIN;

const corsOptions = CORS_ORIGIN
  ? {
      origin: CORS_ORIGIN.split(",").map((origin) => origin.trim()),
    }
  : undefined;

app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", require("./Routes/authRoutes"));
app.use("/api/jobs", require("./Routes/jobRoutes"));
app.use("/api/resume", require("./Routes/resumeRoutes"));

async function startServer() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB Connected");

    if (aiService.enabled) {
      console.log(`AI Service Enabled: ${aiService.serviceName}`);
    } else {
      console.log("AI Service Disabled");
    }

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

startServer();
