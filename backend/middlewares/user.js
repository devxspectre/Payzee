const { logger } = require("../utils/http");
const { verifyToken } = require("../utils/jwt/jwt");

async function authMiddleware(req, res, next) {
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token) {
    return res.status(401).json({
      message: "Authorization token missing",
    });
  }
  try {
    const verification = verifyToken(token);
    if (verification) {
      req.merchantId = verification?.id;
      req.publicKey = verification?.publicKey;
      next();
    } else {
      return res.status(401).json({
        message: "Invalid token",
      });
    }
  } catch (error) {
    logger.error("Authentication error:", error);
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Session expired. Please sign in again.",
      });
    }
    return res.status(403).json({
      message: "Invalid or malformed token",
    });
  }
}

module.exports = { authMiddleware };
