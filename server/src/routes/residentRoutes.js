 
 import { Router } from "express";
 import { createResident, getResidents } from "../controllers/residentController.js";

const router = Router()

router.get("/" , getResidents)
router.post("/", createResident)

export default router