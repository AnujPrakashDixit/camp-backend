import express from "express";
import cors from "cors";
import healthCheckRouter from "./routes/healthcheck.router.js";


const app = express();

// basic configurations
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));

// cors configurations
app.use(cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "http://local:5173",
    credentials:true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use("/api/v1/healthCheck", healthCheckRouter);





export default app;