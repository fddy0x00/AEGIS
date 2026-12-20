import { useEffect, useState } from "react";
import { Activity, AlertTriangle, ClipboardCheck, ShieldCheck, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import api from "../services/api";
import StatCard from "../components/StatCard";

const colors = ["#ef4444", "#f59e0b", "#3b82f6", "#334155"];

export default function Dashboard() {
  const [data, setData] = useState({ stats: { evaluations: 0, findings: 0, critical: 0, completed: 0 }, recent: [], severity: [] });
  const [error, setError] = useState("");
  useEffect(() => { api.get("/dashboard").then(r => setData(r.data)).catch(() => setError("No se pudo conectar con el backend. Comprueba que Express y MongoDB estén iniciados.")); }, []);
  return <div className="space-y-7">
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-blue-400">Security overview</p><h1 className="mt-2 text-3xl font-bold">Dashboard</h1><p className="mt-2 text-sm text-slate-400">Resumen de evaluaciones y estado de seguridad.</p></div><Link to="/evaluations/new" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold shadow-lg shadow-blue-950/40 hover:bg-blue-500">Nueva evaluación <ArrowUpRight size={16}/></Link></div>
    {error && <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-sm text-amber-300">{error}</div>}
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard label="Evaluaciones" value={data.stats.evaluations} detail="Registradas en la plataforma" icon={ClipboardCheck}/>
      <StatCard label="Hallazgos" value={data.stats.findings} detail="Hallazgos documentados" icon={AlertTriangle} tone="amber"/>
      <StatCard label="Críticos" value={data.stats.critical} detail="Requieren revisión prioritaria" icon={ShieldCheck} tone="red"/>
      <StatCard label="Completadas" value={data.stats.completed} detail="Evaluaciones finalizadas" icon={Activity} tone="green"/>
    </div>
    <div className="grid gap-5 xl:grid-cols-[1.2fr_.8fr]">
      <section className="rounded-2xl border border-slate-800 bg-[#101b2b] p-5">
        <div className="mb-5 flex items-center justify-between"><div><h2 className="font-semibold">Evaluaciones recientes</h2><p className="mt-1 text-xs text-slate-500">Actividad registrada en AEGIS</p></div><Link to="/evaluations" className="text-xs text-blue-400 hover:text-blue-300">Ver todas</Link></div>
        {data.recent.length ? <div className="overflow-x-auto"><table className="w-full min-w-[520px] text-left text-sm"><thead className="text-xs text-slate-500"><tr><th className="pb-3">Objetivo</th><th className="pb-3">Estado</th><th className="pb-3">Fecha</th></tr></thead><tbody>{data.recent.map(x=><tr key={x._id} className="border-t border-slate-800"><td className="py-4 font-medium">{x.name}</td><td className="py-4"><span className="rounded-full bg-blue-500/10 px-2.5 py-1 text-xs text-blue-300">{x.status}</span></td><td className="py-4 text-xs text-slate-500">{new Date(x.createdAt).toLocaleDateString("es-CL")}</td></tr>)}</tbody></table></div> : <div className="rounded-xl border border-dashed border-slate-700 py-10 text-center text-sm text-slate-500">Todavía no hay evaluaciones. Crea la primera para comenzar.</div>}
      </section>
      <section className="rounded-2xl border border-slate-800 bg-[#101b2b] p-5"><h2 className="font-semibold">Hallazgos por severidad</h2><p className="mt-1 text-xs text-slate-500">Distribución de los hallazgos guardados</p>
        {data.severity.length ? <><div className="h-56"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={data.severity} dataKey="value" nameKey="name" innerRadius={58} outerRadius={84} paddingAngle={4}>{data.severity.map((e,i)=><Cell key={e.name} fill={colors[i%colors.length]}/>)}</Pie><Tooltip contentStyle={{background:"#0b1423",border:"1px solid #334155",borderRadius:12}}/></PieChart></ResponsiveContainer></div><div className="grid grid-cols-2 gap-2">{data.severity.map((s,i)=><div key={s.name} className="flex items-center gap-2 text-xs text-slate-400"><span className="h-2 w-2 rounded-full" style={{background:colors[i%colors.length]}}/>{s.name}: {s.value}</div>)}</div></> : <div className="py-16 text-center text-sm text-slate-500">Sin datos suficientes para el gráfico.</div>}
      </section>
    </div>
    <section className="rounded-2xl border border-slate-800 bg-[#101b2b] p-5"><h2 className="font-semibold">Metodología AEGIS</h2><p className="mt-1 text-xs text-slate-500">Ciclo de evaluación y mejora</p><div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{[{n:"01",t:"Detectar",d:"Recopilar resultados y evidencias."},{n:"02",t:"Priorizar",d:"Clasificar según riesgo e impacto."},{n:"03",t:"Recomendar",d:"Proponer acciones correctivas."},{n:"04",t:"Verificar",d:"Registrar pruebas posteriores."}].map(x=><div key={x.n} className="rounded-xl border border-slate-800 bg-[#0b1423] p-4"><div className="text-xs font-bold text-blue-400">{x.n}</div><h3 className="mt-2 font-semibold">{x.t}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{x.d}</p></div>)}</div></section>
  </div>;
}
