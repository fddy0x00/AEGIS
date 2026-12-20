import mongoose from "mongoose";

const findingSchema = new mongoose.Schema({
  evaluation: { type: mongoose.Schema.Types.ObjectId, ref: "Evaluation", default: null },
  code: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, default: "" },
  severity: { type: String, enum: ["Crítica", "Alta", "Media", "Baja", "Informativa"], default: "Informativa" },
  status: { type: String, enum: ["Abierto", "En corrección", "Verificado", "Inconcluso"], default: "Abierto" },
  evidence: { type: String, default: "" },
  recommendation: { type: String, default: "" }
}, { timestamps: true });

export default mongoose.model("Finding", findingSchema);
