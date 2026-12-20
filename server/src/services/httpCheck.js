export async function checkHttp(target) {
  const started = Date.now();
  try {
    const response = await fetch(target, { method: "HEAD", redirect: "manual", signal: AbortSignal.timeout(10000), headers: { "User-Agent": "AEGIS-Authorized-Lab/1.0" } });
    const headers = Object.fromEntries(response.headers.entries());
    const expected = [["strict-transport-security","HSTS"],["content-security-policy","CSP"],["x-content-type-options","X-Content-Type-Options"],["x-frame-options","X-Frame-Options"],["referrer-policy","Referrer-Policy"],["permissions-policy","Permissions-Policy"]];
    const missing = expected.filter(([key]) => !headers[key]).map(([,label]) => label);
    return { ok:true, status:response.status, statusText:response.statusText, elapsedMs:Date.now()-started, headers, missingSecurityHeaders:missing, summary:`Respuesta HTTP ${response.status}. Encabezados de seguridad ausentes: ${missing.length}.` };
  } catch (error) { return { ok:false, elapsedMs:Date.now()-started, summary:`Comprobación inconclusa: ${error.name === "TimeoutError" ? "tiempo límite agotado" : error.message}.` }; }
}
