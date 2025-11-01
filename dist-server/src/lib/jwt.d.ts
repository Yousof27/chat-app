import jwt from "jsonwebtoken";
export declare function signToken(payload: object): string;
export declare function verifyToken(token: string): string | jwt.JwtPayload | null;
