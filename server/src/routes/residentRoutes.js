 
 import { Router } from "express";
 import { getResidents } from "../controllers/residentController.js";

const router = Router()

router.get("/" , getResidents)

export default router