import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import evaluationsRouter from "./routes/evaluations.js";
import findingsRouter from "./routes/findings.js";
import dashboardRouter from "./routes/dashboard.js";
import { notFound, errorHandler } from "./middleware/errors.js";

const app = express();
app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://127.0.0.1:5173" }));
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));

app.get("/api/health", (req, res) => res.json({ status: "ok", service: "AEGIS API", time: new Date(), tools: { nmapEnabled: process.env.SCAN_ENABLED === "true", allowedTargets: (process.env.ALLOWED_TARGETS || "127.0.0.1,localhost").split(",").map(x => x.trim()).filter(Boolean) } }));
app.use("/api/evaluations", evaluationsRouter);
app.use("/api/findings", findingsRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/reports", dashboardRouter);
app.use(notFound);
app.use(errorHandler);

const port = Number(process.env.PORT) || 4000;
try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/aegis");
    console.log("MongoDB conectado.");
    app.listen(port, "127.0.0.1", () => console.log(`AEGIS API escuchando en http://127.0.0.1:${port}`));
} catch (error) { console.error("No se pudo conectar a MongoDB:", error.message); process.exit(1) }
