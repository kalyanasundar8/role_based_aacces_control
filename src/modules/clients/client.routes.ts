import express from "express";
import { admin, guest, manager, user } from "./client.controller.js";
import { AuthMiddleware } from "../../middleware/auth.middleware.js";
import { RolesMiddleware } from "../../middleware/roles.middleware.js";

const clientRouter = express.Router();

clientRouter.get(
  "/admin",
  AuthMiddleware,
  RolesMiddleware(["ADMIN", "MANAGER", "USER", "GUEST"]),
  admin,
);
clientRouter.get(
  "/manager",
  AuthMiddleware,
  RolesMiddleware(["ADMIN", "MANAGER"]),
  manager,
);
clientRouter.get(
  "/user",
  AuthMiddleware,
  RolesMiddleware(["ADMIN", "MANAGER", "USER"]),
  user,
);
clientRouter.get("/guest", AuthMiddleware, RolesMiddleware(["GUEST"]), guest);

export default clientRouter;
