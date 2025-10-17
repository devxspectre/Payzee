import jwt from "jsonwebtoken";
declare function verifyToken(token: string): string | false | jwt.JwtPayload;
declare function generateToken(payload: string): string;
export { verifyToken, generateToken };
//# sourceMappingURL=jwt.d.ts.map