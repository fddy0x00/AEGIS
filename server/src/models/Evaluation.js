import mongoose from "mongoose";

const evaluationSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  target: { type: String, required: true, trim: true, maxlength: 253 },
  authorization: { type: Boolean, required: true, default: false },
  status: { type: String, enum: ["Registrada", "En ejecución", "Completada", "Inconclusa"], default: "Registrada" },
  scanSummary: { type: String, default: "" }
}, { timestamps: true });

export default mongoose.model("Evaluation", evaluationSchema);
