import { Router } from "express";
import checkAuth from "../../middleware/auth.middleware.js";
import { aiAgentChat, aiChat, multiAiAgentChat } from "./ai.controller.js";

const AiRouter = Router()

AiRouter.use(checkAuth)

AiRouter.post('/chat', aiChat)
AiRouter.post('/agent-chat', aiAgentChat)
AiRouter.post('/multi-agent-chat', multiAiAgentChat)

export default AiRouter;