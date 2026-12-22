import { Router } from "express";
import checkAuth from "../../middleware/auth.middleware.js";
import { aiAgentChat, aiChat } from "./ai.controller.js";

const AiRouter = Router()

AiRouter.use(checkAuth)

AiRouter.post('/chat', aiChat)
AiRouter.post('/agent-chat', aiAgentChat)

export default AiRouter;