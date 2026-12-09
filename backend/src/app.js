import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { env } from "./config/env.js";
import authRoutes from "./routes/auth.routes.js";
import reportRoutes from "./routes/report.routes.js";
import serviceRoutes from "./routes/service.routes.js";
import orderRoutes from "./routes/order.routes.js";
import trackRoutes from "./routes/track.routes.js";

const app = express();
const corsOptions = {
  origin: [env.frontendURL],
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE", // only allow HTTP methods
};
const limiter = rateLimit({
  legacyHeaders: false,
  standardHeaders: "draft-7",
  windowMs: 60 * 60 * 1000, //60 minutes
  limit: 1000, //limit each IP to 1000 requests per windowsMs
  message: { message: "Too many requests, please try again later" },
});

app.use(helmet(), cors(corsOptions));

app.get("/health", (req, res) => res.json({ ok: true }));

app.use(limiter, express.json({ limit: "10kb" }));

app.use("/auth", authRoutes);
app.use("/reports", reportRoutes);
app.use("/services", serviceRoutes);
app.use("/orders", orderRoutes);
app.use("/track", trackRoutes);

app.use((err, req, res, next) => {
  if (err.status) return res.status(err.status).json({ message: err.message });
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

export default app;
