 
 import { Router } from "express";
 import { createResident, getResidentById, getResidents, updateResident } from "../controllers/residentController.js";

const router = Router()

router.get("/" , getResidents)//get resident by floor 
router.get("/:id" , getResidentById)//get resident by id
router.post("/", createResident)// create resident
router.put("/:id" , updateResident) // update resident

export default router