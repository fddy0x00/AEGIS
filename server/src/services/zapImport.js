const riskMap = { "3":"Alta", "2":"Media", "1":"Baja", "0":"Informativa" };
export function normalizeZapReport(report, evaluationId) {
  const sites = Array.isArray(report?.site) ? report.site : [];
  return sites.flatMap(site => (site.alerts || []).map(alert => ({
    evaluation:evaluationId, code:`ZAP-${String(alert.pluginid || alert.alertRef || "ALERT").slice(0,40)}`,
    title:String(alert.name || alert.alert || "Alerta OWASP ZAP").slice(0,180),
    description:String(alert.desc || alert.description || "").replace(/<[^>]*>/g," ").slice(0,4000),
    severity:riskMap[String(alert.riskcode ?? alert.risk ?? "0")] || (/high/i.test(String(alert.risk))?"Alta":/medium/i.test(String(alert.risk))?"Media":/low/i.test(String(alert.risk))?"Baja":"Informativa"),
    status:"Abierto", evidence:(alert.instances || []).slice(0,10).map(x=>[x.uri,x.method,x.param,x.evidence].filter(Boolean).join(" | ")).join("\n") || String(alert.other || "Alerta importada desde informe ZAP."),
    recommendation:String(alert.solution || alert.reference || "Revisar la alerta en OWASP ZAP y aplicar la corrección correspondiente.").replace(/<[^>]*>/g," ").slice(0,3000)
  })));
}
