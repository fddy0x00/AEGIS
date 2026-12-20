import { NavLink } from "react-router-dom";
import { ShieldCheck, LayoutDashboard, ClipboardList, Bug, RefreshCw, FileText, FlaskConical, Settings, Activity } from "lucide-react";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/evaluations", label: "Evaluaciones", icon: ClipboardList },
  { to: "/findings", label: "Hallazgos", icon: Bug },
  { to: "/verifications", label: "Verificaciones", icon: RefreshCw },
  { to: "/reports", label: "Informes", icon: FileText },
  { to: "/laboratory", label: "Laboratorio", icon: FlaskConical },
  { to: "/settings", label: "Configuración", icon: Settings },
];

export default function Sidebar() {
  return <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-slate-800 bg-[#0b1423] p-5 md:flex">
    <div className="mb-9 flex items-center gap-3">
      <div className="rounded-xl bg-blue-600/15 p-2 text-blue-400"><ShieldCheck size={27}/></div>
      <div><div className="text-xl font-black tracking-wider">AEGIS<span className="text-blue-500">.</span></div><div className="text-[10px] uppercase tracking-[.2em] text-slate-500">Security platform</div></div>
    </div>
    <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-slate-500">Workspace</div>
    <nav className="flex-1 space-y-1">
      {links.map(({to,label,icon:Icon,end}) => <NavLink key={to} to={to} end={end} className={({isActive}) => `flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${isActive ? "bg-blue-600/15 text-blue-300 ring-1 ring-blue-500/20" : "text-slate-400 hover:bg-slate-800/70 hover:text-white"}`}>
        <Icon size={18}/>{label}
      </NavLink>)}
    </nav>
    <div className="rounded-xl border border-emerald-500/15 bg-emerald-500/5 p-3">
      <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300"><Activity size={15}/> Plataforma activa</div>
      <p className="mt-1 text-[11px] leading-5 text-slate-500">MVP académico · entorno local</p>
    </div>
  </aside>;
}
