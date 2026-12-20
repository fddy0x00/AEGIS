import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import api from "../services/api";

export default function Evaluations() {
  const [items,setItems] = useState([]); const [query,setQuery] = useState(""); const [error,setError] = useState("");
  const load=()=>api.get("/evaluations").then(r=>setItems(r.data)).catch(()=>setError("No se pudo cargar la información del servidor."));
  useEffect(()=>{load()},[]);
  const filtered=items.filter(x=>(x.name+" "+x.target).toLowerCase().includes(query.toLowerCase()));
  return <div className="space-y-6"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-widest text-blue-400">Gestión</p><h1 className="mt-2 text-3xl font-bold">Evaluaciones</h1><p className="mt-2 text-sm text-slate-400">Administra los diagnósticos registrados.</p></div><Link to="/evaluations/new" className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold hover:bg-blue-500"><Plus size={17}/> Nueva evaluación</Link></div>
  <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#101b2b] px-3 py-3"><Search size={17} className="text-slate-500"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar por nombre u objetivo..." className="w-full bg-transparent text-sm outline-none placeholder:text-slate-600"/></div>
  {error&&<p className="text-sm text-amber-300">{error}</p>}
  <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#101b2b]"><table className="w-full min-w-[650px] text-left text-sm"><thead className="bg-slate-900/50 text-xs uppercase text-slate-500"><tr>{["Evaluación","Objetivo","Estado","Fecha"].map(x=><th key={x} className="px-5 py-4">{x}</th>)}</tr></thead><tbody>{filtered.map(x=><tr key={x._id} className="border-t border-slate-800"><td className="px-5 py-4 font-medium">{x.name}</td><td className="px-5 py-4 text-slate-400">{x.target}</td><td className="px-5 py-4"><span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-300">{x.status}</span></td><td className="px-5 py-4 text-slate-500">{new Date(x.createdAt).toLocaleString("es-CL")}</td></tr>)}</tbody></table>{!filtered.length&&<div className="p-12 text-center text-sm text-slate-500">No hay evaluaciones para mostrar.</div>}</div></div>;
}
