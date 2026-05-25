import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { JwtPayload } from "../utils/jwt.payload.js";

export const AuthMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer")) {
      res.status(401).json({
        message: "No token provided",
      });
    }

    let token = authHeader?.split(" ")[1] as string;

    const decoded = jwt.verify(
      token,
      process.env.SECRET as string,
    ) as JwtPayload;

    if (!decoded) {
      res.status(400).json({ message: "Token invalid or expired" });
    }

    req.user = {
      id: decoded.id,
      roles: decoded.role ? [decoded.role] : [],
    };
    next();
  } catch (error) {
    console.log(error);
  }
};
