 
 import { Router } from "express";
 import { createResident, deleteResident, getResidentById, getResidents, updateResident } from "../controllers/residentController.js";

const router = Router()

router.get("/" , getResidents)//get resident by floor 
router.get("/:id" , getResidentById)//get resident by id
router.post("/", createResident)// create resident
router.put("/:id" , updateResident) // update resident
router.delete("/:id" , deleteResident) // delete resident

export default router