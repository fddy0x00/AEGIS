export default function StatCard({ label, value, detail, icon: Icon, tone = "blue" }) {
  const tones = { blue: "bg-blue-500/10 text-blue-400", red: "bg-red-500/10 text-red-400", amber: "bg-amber-500/10 text-amber-400", green: "bg-emerald-500/10 text-emerald-400" };
  return <div className="rounded-2xl border border-slate-800 bg-[#101b2b] p-5">
    <div className="flex items-start justify-between"><p className="text-sm text-slate-400">{label}</p><div className={`rounded-xl p-2 ${tones[tone]}`}><Icon size={19}/></div></div>
    <div className="mt-4 text-3xl font-bold tracking-tight">{value}</div><p className="mt-1 text-xs text-slate-500">{detail}</p>
  </div>;
}
