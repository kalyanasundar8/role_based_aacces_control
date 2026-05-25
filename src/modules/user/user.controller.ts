import type { Request, Response, NextFunction } from "express";
import { registerUser } from "./user.service.js";

export const registerUserController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userData = req.body;
        const user = await registerUser(userData);
        if (user) {
            res.status(201).json({ message: "Account created", data: user });
        } else {
            res.status(400).json({ message: "Unable to create account" });
        }
    } catch (error) {
        console.log(error)
        next();
    }
}