import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Evaluations from "./pages/Evaluations";
import NewEvaluation from "./pages/NewEvaluation";
import Findings from "./pages/Findings";
import Verifications from "./pages/Verifications";
import Reports from "./pages/Reports";
import Laboratory from "./pages/Laboratory";
import Settings from "./pages/Settings";

export default function App(){
 return <Layout><Routes>
  <Route path="/" element={<Dashboard/>}/>
  <Route path="/evaluations" element={<Evaluations/>}/>
  <Route path="/evaluations/new" element={<NewEvaluation/>}/>
  <Route path="/findings" element={<Findings/>}/>
  <Route path="/verifications" element={<Verifications/>}/>
  <Route path="/reports" element={<Reports/>}/>
  <Route path="/laboratory" element={<Laboratory/>}/>
  <Route path="/settings" element={<Settings/>}/>
  <Route path="*" element={<div className="text-slate-300">Página no encontrada.</div>}/>
 </Routes></Layout>;
}
