import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import api from "../services/api";

export default function NewEvaluation() {
  const [form,setForm]=useState({name:"",target:"http://127.0.0.1:3000",authorization:false});
  const [busy,setBusy]=useState(false); const [error,setError]=useState(""); const navigate=useNavigate();
  const change=e=>setForm({...form,[e.target.name]:e.target.type==="checkbox"?e.target.checked:e.target.value});
  const submit=async e=>{e.preventDefault();setError("");setBusy(true);try{await api.post("/evaluations",form);navigate("/evaluations")}catch(err){setError(err.response?.data?.message||"No se pudo crear la evaluación.")}finally{setBusy(false)}};
  return <div className="mx-auto max-w-2xl space-y-6"><div><p className="text-xs font-bold uppercase tracking-widest text-blue-400">Nueva evaluación</p><h1 className="mt-2 text-3xl font-bold">Registrar objetivo</h1><p className="mt-2 text-sm text-slate-400">Registra el alcance y la autorización antes de cualquier prueba.</p></div>
  <form onSubmit={submit} className="space-y-5 rounded-2xl border border-slate-800 bg-[#101b2b] p-6"><div><label className="mb-2 block text-sm font-medium">Nombre de la evaluación</label><input required name="name" value={form.name} onChange={change} maxLength="100" placeholder="Ej. Juice Shop - Laboratorio" className="w-full rounded-xl border border-slate-700 bg-[#0b1423] px-4 py-3 text-sm outline-none focus:border-blue-500"/></div>
  <div><label className="mb-2 block text-sm font-medium">Objetivo autorizado</label><input required name="target" value={form.target} onChange={change} placeholder="http://127.0.0.1:3000" className="w-full rounded-xl border border-slate-700 bg-[#0b1423] px-4 py-3 text-sm outline-none focus:border-blue-500"/><p className="mt-2 text-xs text-slate-500">En esta versión solo se admiten objetivos locales incluidos en la lista permitida del backend.</p></div>
  <label className="flex items-start gap-3 rounded-xl border border-slate-700 bg-[#0b1423] p-4"><input type="checkbox" name="authorization" checked={form.authorization} onChange={change} className="mt-1 accent-blue-500"/><span className="text-sm text-slate-300">Confirmo que tengo autorización para evaluar este objetivo y que pertenece a mi laboratorio o entorno controlado.</span></label>
  {error&&<div className="rounded-lg border border-red-500/20 bg-red-500/5 p-3 text-sm text-red-300">{error}</div>}
  <div className="flex items-center gap-2 rounded-xl bg-blue-500/5 p-3 text-xs text-blue-300"><ShieldCheck size={17}/> Crear una evaluación no ejecuta automáticamente ningún escaneo.</div>
  <button disabled={busy} className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold hover:bg-blue-500 disabled:opacity-50">{busy?"Guardando...":"Guardar evaluación"}</button></form></div>;
}
