import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import config from "./config/envConfig.js";
import chatRouter from "./routes/chat.route.js";
import ApiError from "./utils/ApiError.js";

const app = express();

app.use(
  cors({
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    credentials: true,
    origin: config.ORIGIN,
    optionsSuccessStatus: 204,
  }),
);

app.use(express.json({ limit: "16kb" }));
app.set("trust proxy", 1);
app.use(cookieParser());
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.json({ message: "Welcome to Candiate AI" });
});

app.get("/health", (req, res) => {
  res.json({ message: "Server is running perfectly" });
});

app.use("/api/v1", chatRouter);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});


app.use((err, req, res, next) => {

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, message: "Invalid JSON body" });
  }
  if (err.type === "entity.too.large") {
    return res.status(413).json({ success: false, message: "Request body too large" });
  }

  const statusCode = err instanceof ApiError ? err.statusCode : 500;
  if (statusCode >= 500) console.error("Unhandled error:", err.message);

  res.status(statusCode).json({
    success: false,
    message: err instanceof ApiError ? err.message : "Something went wrong",
    errors: err instanceof ApiError ? err.errors : [],
  });
});

export default app;
