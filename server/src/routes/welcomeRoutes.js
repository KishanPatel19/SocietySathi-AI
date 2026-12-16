import { Router } from "express";
import { welcome } from "../controllers/welcomeController.js";

const router = Router()

router.get("/",welcome)

export default router