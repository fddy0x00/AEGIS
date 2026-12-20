import { Bell, Search, Shield } from "lucide-react";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  return <div className="min-h-screen bg-[#080f1c] text-slate-100">
    <Sidebar/>
    <div className="md:pl-64">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-800 bg-[#080f1c]/90 px-5 backdrop-blur-xl md:px-8">
        <div className="flex items-center gap-2 text-sm text-slate-400"><Shield size={16} className="text-blue-400"/> Centro de seguridad <span className="text-slate-700">/</span> <span className="text-slate-200">AEGIS</span></div>
        <div className="flex items-center gap-4"><div className="hidden items-center gap-2 rounded-lg border border-slate-800 px-3 py-2 text-xs text-slate-500 sm:flex"><Search size={14}/> Panel de control</div><button aria-label="Notificaciones" className="text-slate-400 hover:text-white"><Bell size={19}/></button><div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600/20 text-xs font-bold text-blue-300">AD</div></div>
      </header>
      <main className="mx-auto max-w-[1600px] p-5 md:p-8">{children}</main>
    </div>
  </div>;
}
