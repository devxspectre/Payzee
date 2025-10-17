import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../../config.js";
function verifyToken(token) {
    try {
        return jwt.verify(token, JWT_SECRET);
    }
    catch (error) {
        console.error("Token verification failed:", error.message);
        return false;
    }
}
function generateToken(payload) {
    const token = jwt.sign(payload, JWT_SECRET, {
        algorithm: "HS256",
        expiresIn: "1h",
    });
    return token;
}
export { verifyToken, generateToken };
//# sourceMappingURL=jwt.js.map