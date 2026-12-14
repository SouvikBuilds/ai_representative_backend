import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import config from "./config/envConfig.js";
import chatRouter from "./routes/chat.route.js";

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

export default app;
