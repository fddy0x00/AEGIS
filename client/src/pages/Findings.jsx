import { useEffect, useState } from "react";
import api from "../services/api";

export default function Findings() {
 const [items,setItems]=useState([]); const [error,setError]=useState("");
 useEffect(()=>{api.get("/findings").then(r=>setItems(r.data)).catch(()=>setError("No se pudieron cargar los hallazgos."))},[]);
 const color={Crítica:"text-red-300 bg-red-500/10",Alta:"text-orange-300 bg-orange-500/10",Media:"text-amber-300 bg-amber-500/10",Baja:"text-blue-300 bg-blue-500/10"};
 return <div className="space-y-6"><div><p className="text-xs font-bold uppercase tracking-widest text-blue-400">Análisis</p><h1 className="mt-2 text-3xl font-bold">Hallazgos</h1><p className="mt-2 text-sm text-slate-400">Resultados documentados y su nivel de prioridad.</p></div>{error&&<p className="text-sm text-amber-300">{error}</p>}<div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#101b2b]"><table className="w-full min-w-[700px] text-left text-sm"><thead className="text-xs uppercase text-slate-500"><tr>{["ID","Hallazgo","Severidad","Estado","Evidencia"].map(x=><th key={x} className="px-5 py-4">{x}</th>)}</tr></thead><tbody>{items.map(x=><tr key={x._id} className="border-t border-slate-800"><td className="px-5 py-4 text-blue-300">{x.code}</td><td className="px-5 py-4 font-medium">{x.title}<p className="mt-1 text-xs text-slate-500">{x.description}</p></td><td className="px-5 py-4"><span className={`rounded-full px-3 py-1 text-xs ${color[x.severity]||color.Baja}`}>{x.severity}</span></td><td className="px-5 py-4 text-slate-400">{x.status}</td><td className="px-5 py-4 text-slate-400">{x.evidence||"No adjunta"}</td></tr>)}</tbody></table>{!items.length&&<div className="p-12 text-center text-sm text-slate-500">No hay hallazgos registrados.</div>}</div></div>;
}
