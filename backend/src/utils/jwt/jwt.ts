import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../../config.js";

function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error: any) {
    console.error("Token verification failed:", error.message);
    return false;
  }
}

function generateToken(payload: string) {
  const token = jwt.sign(payload, JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: "1h",
  });
  return token;
}

export { verifyToken, generateToken };
