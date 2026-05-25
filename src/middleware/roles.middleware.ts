import type { NextFunction, Request, Response } from "express";

export const RolesMiddleware = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user?.roles;

    if (!userRole) {
      return res.status(403).json({ message: "Access denied" });
    }

    const hasRole = roles.some((role) => userRole.includes(role));

    if (!hasRole) {
      return res.status(403).json({ message: "Access denied" });
    }

    next();
  };
};
