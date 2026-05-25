import type { NextFunction, Request, Response } from "express";

export const admin = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  res.status(200).json({ message: "Welcome admin" });
};

export const manager = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  res.status(200).json({ message: "Welcome manager" });
};

export const user = async (req: Request, res: Response, next: NextFunction) => {
  res.status(200).json({ message: "Welcome user" });
};

export const guest = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  res.status(200).json({ message: "Welcome guest" });
};
