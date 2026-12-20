import { Router } from "express";
import Finding from "../models/Finding.js";
const router = Router();
router.get("/", async (req,res,next)=>{try{res.json(await Finding.find().populate("evaluation","name target").sort({createdAt:-1}).limit(200).lean())}catch(e){next(e)}});
export default router;
