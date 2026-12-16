import { Router } from "express";
import checkAuth from "../../middleware/auth.middleware.js";
import { aiChat } from "./ai.controller.js";

const AiRouter = Router()

AiRouter.use(checkAuth)

AiRouter.post('/', aiChat)

export default AiRouter;