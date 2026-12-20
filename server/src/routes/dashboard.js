import { Router } from "express";
import Evaluation from "../models/Evaluation.js";
import Finding from "../models/Finding.js";
const router=Router();
router.get("/",async(req,res,next)=>{
 try{
  const [evaluations,findings,critical,completed,recent,grouped]=await Promise.all([
   Evaluation.countDocuments(),Finding.countDocuments(),Finding.countDocuments({severity:"Crítica"}),Evaluation.countDocuments({status:"Completada"}),
   Evaluation.find().sort({createdAt:-1}).limit(6).lean(),
   Finding.aggregate([{$group:{_id:"$severity",value:{$sum:1}}}])
  ]);
  res.json({stats:{evaluations,findings,critical,completed},recent,severity:grouped.map(x=>({name:x._id,value:x.value}))});
 }catch(e){next(e)}
});
router.get("/summary",async(req,res,next)=>{
 try{const [evaluations,findings]=await Promise.all([Evaluation.find().sort({createdAt:-1}).lean(),Finding.find().sort({createdAt:-1}).lean()]);res.json({generatedAt:new Date(),totalEvaluations:evaluations.length,totalFindings:findings.length,evaluations,findings})}catch(e){next(e)}
});
export default router;
