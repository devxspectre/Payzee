import { verifyToken } from "./utils/jwt/index.js";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import cookieParser from "cookie-parser";
import bodyParser from "body-parser";
import cors from "cors";
import express from "express";
import { PORT } from "./config.js";
import { logger } from "./utils/http/index.js";
const app = express();
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1000,
    message: "Too many requests from this IP, please try again after 15 minutes",
});
app.use(apiLimiter);
app.use(helmet());
app.use(cors());
app.use(cookieParser()); //set cookie using res.cookie
app.use(bodyParser.json());
app.get("/", async (req, res) => {
    return res.json({
        msg: "Welcome to Payzee - A Solana Payment Gateway",
        version: "1.0.0",
        status: "operational",
    });
});
// app.get("/profile", async (req, res) => {
//   const token = req.headers["authorization"]?.split(" ")[1];
//   const verification = verifyToken(token);
//   if (!token || !verification) {
//     return res.status(403).json({
//       message: "Not authorized",
//     });
//   }
//   return res.json({
//     message: "User signed in!",
//   });
// });
import { Kafka } from "kafkajs";
const kafka = new Kafka({
    clientId: "my-app",
    brokers: ["kafka:9092"], // not localhost
});
await kafka.admin().connect();
console.log("✅ Kafka is reachable");
// app.use("/api/v1/user", require("./routes/user"));
// app.use("/api/v1/transaction", require("./routes/transaction"));
const server = app.listen(PORT, async () => {
    console.log(`Payzee Payment Gateway listening on port ${PORT}`);
});
process.on("SIGTERM", () => {
    logger.info("SIGTERM received, shutting down gracefully");
    server.close(() => {
        logger.info("Process terminated");
    });
});
//ctrl+c you have time to perform cleaning tasks
process.on("SIGINT", () => {
    logger.info("SIGINT received, shutting down gracefully");
    server.close(() => {
        logger.info("Process terminated");
    });
});
//# sourceMappingURL=index.js.map