import { Router } from "express";
import { login, logout, me, signup } from "./user.controller.js";
import checkAuth from "../../middeleware/auth.middleware.js";

const UserRouter = Router();

UserRouter.post("/", signup)
UserRouter.post("/login", login)
UserRouter.get("/logout", logout)
UserRouter.get("/me", checkAuth, me)

export default UserRouter;