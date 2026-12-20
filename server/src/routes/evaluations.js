import { Router } from "express";
import Evaluation from "../models/Evaluation.js";
import Finding from "../models/Finding.js";
import { runNmap } from "../services/scanner.js";
import { checkHttp } from "../services/httpCheck.js";
import { normalizeZapReport } from "../services/zapImport.js";

const router = Router();
const allowedTargets = (process.env.ALLOWED_TARGETS || "127.0.0.1,localhost").split(",").map(x=>x.trim().toLowerCase()).filter(Boolean);
function validateTarget(target) {
  try { const u=new URL(target); return ["http:","https:"].includes(u.protocol) && !u.username && !u.password && allowedTargets.includes(u.hostname.toLowerCase()); }
  catch { return false; }
}
async function authorizedEvaluation(id) {
  const item=await Evaluation.findById(id);
  if (!item) return {error:"Evaluación no encontrada.",status:404};
  if (!item.authorization || !validateTarget(item.target)) return {error:"El objetivo no cumple los controles de autorización.",status:403};
  return {item};
}
router.get("/",async(req,res,next)=>{try{res.json(await Evaluation.find().sort({createdAt:-1}).limit(100).lean())}catch(e){next(e)}});
router.post("/",async(req,res,next)=>{try{
  const {name,target,authorization}=req.body;
  if(!name||typeof name!=="string"||!target||typeof target!=="string")return res.status(400).json({message:"Nombre y objetivo son obligatorios."});
  if(authorization!==true)return res.status(403).json({message:"Debes confirmar que tienes autorización."});
  if(!validateTarget(target))return res.status(400).json({message:"Objetivo no permitido. Usa únicamente un host incluido en ALLOWED_TARGETS."});
  res.status(201).json(await Evaluation.create({name:name.trim(),target,authorization:true}));
}catch(e){next(e)}});
router.post("/:id/scan/nmap",async(req,res,next)=>{try{
  const checked=await authorizedEvaluation(req.params.id);if(checked.error)return res.status(checked.status).json({message:checked.error});
  const {item}=checked;item.status="En ejecución";await item.save();const result=await runNmap(item.target);
  item.status=result.ok?"Completada":"Inconclusa";item.scanSummary=result.summary;await item.save();
  if(result.ok)for(const port of result.ports)await Finding.findOneAndUpdate({evaluation:item._id,code:`NMAP-${port.port}-${port.protocol}`},{$set:{evaluation:item._id,code:`NMAP-${port.port}-${port.protocol}`,title:`Puerto ${port.port}/${port.protocol} abierto`,description:`Servicio observado: ${port.service||"no identificado"}. Esta observación no confirma por sí sola una vulnerabilidad.`,severity:"Informativa",status:"Abierto",evidence:port.service||"Puerto abierto",recommendation:"Verificar si el servicio es necesario, mantenerlo actualizado y limitar su exposición."}},{upsert:true,new:true,setDefaultsOnInsert:true});
  res.json({evaluation:item,result});
}catch(e){next(e)}});
router.post("/:id/check/http",async(req,res,next)=>{try{
  const checked=await authorizedEvaluation(req.params.id);if(checked.error)return res.status(checked.status).json({message:checked.error});
  const {item}=checked;const result=await checkHttp(item.target);item.scanSummary=result.summary;item.status=result.ok?"Completada":"Inconclusa";await item.save();
  if(result.ok){const names={"strict-transport-security":"HSTS","content-security-policy":"Content-Security-Policy","x-content-type-options":"X-Content-Type-Options","x-frame-options":"X-Frame-Options","referrer-policy":"Referrer-Policy","permissions-policy":"Permissions-Policy"};
    for(const [key,label] of Object.entries(names)){const present=Boolean(result.headers[key]);await Finding.findOneAndUpdate({evaluation:item._id,code:`HTTP-${key.toUpperCase()}`},{$set:{evaluation:item._id,code:`HTTP-${key.toUpperCase()}`,title:`Encabezado ${label} ${present?"presente":"ausente"}`,description:present?"El servidor devolvió el encabezado en la respuesta HEAD.":"No se observó el encabezado en la respuesta HEAD; validar con petición GET y según el contexto de la aplicación.",severity:present?"Informativa":"Baja",status:"Abierto",evidence:present?`${label}: ${result.headers[key]}`:`HTTP ${result.status}; encabezado no observado.`,recommendation:`Evaluar la configuración de ${label} según el tipo de aplicación y sus requisitos.`}},{upsert:true,new:true,setDefaultsOnInsert:true});}
  }
  res.json({evaluation:item,result});
}catch(e){next(e)}});
router.post("/:id/import/zap",async(req,res,next)=>{try{
  const checked=await authorizedEvaluation(req.params.id);if(checked.error)return res.status(checked.status).json({message:checked.error});
  const report=req.body?.report||req.body;if(!report||typeof report!=="object"||!Array.isArray(report.site))return res.status(400).json({message:"Formato no reconocido. Importa el JSON de informe de OWASP ZAP (JSON tradicional con propiedad site)."});
  const alerts=normalizeZapReport(report,checked.item._id);for(const finding of alerts)await Finding.findOneAndUpdate({evaluation:checked.item._id,code:finding.code,title:finding.title},{$set:finding},{upsert:true,new:true,setDefaultsOnInsert:true});
  checked.item.scanSummary=`Importación OWASP ZAP: ${alerts.length} alertas procesadas desde un informe JSON.`;checked.item.status="Completada";await checked.item.save();
  res.json({message:"Informe ZAP procesado.",imported:alerts.length,evaluation:checked.item});
}catch(e){next(e)}});
export default router;
