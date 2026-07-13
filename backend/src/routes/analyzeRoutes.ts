import { Router } from "express";
import { analyzeController } from "../controllers/analysecontrol";

const router = Router();

router.post("/", analyzeController);

export default router;