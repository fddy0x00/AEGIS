import { spawn } from "node:child_process";

const enabled = process.env.SCAN_ENABLED === "true";

export function runNmap(target) {
  return new Promise((resolve) => {
    if (!enabled) return resolve({ok:false,summary:"El motor Nmap está desactivado. Configura SCAN_ENABLED=true para habilitarlo en un laboratorio autorizado.",ports:[]});

    let url;
    try { url = new URL(target); } catch { return resolve({ok:false,summary:"Objetivo inválido.",ports:[]}); }
    const host = url.hostname;
    // Escaneo TCP limitado de puertos comunes. Sin scripts NSE ni detección agresiva.
    const args = ["-Pn","-n","-sT","--connect-timeout","3","--host-timeout","25s","-p","22,80,443,3000,4000,8080","-oG","-",host];
    let output = "";
    let settled = false;
    const finish = value => { if (!settled) { settled=true; resolve(value); } };
    const child = spawn("nmap", args, {shell:false, windowsHide:true});
    const timer = setTimeout(()=>{child.kill("SIGKILL");finish({ok:false,summary:"Tiempo límite alcanzado. Resultado inconcluso.",ports:[]})},30000);
    child.stdout.on("data",chunk=>output+=chunk.toString());
    child.stderr.on("data",()=>{});
    child.on("error",()=>{clearTimeout(timer);finish({ok:false,summary:"No se pudo ejecutar Nmap. Comprueba que esté instalado en el equipo del backend.",ports:[]})});
    child.on("close",code=>{
      clearTimeout(timer);
      const ports=[];
      for (const line of output.split(/\r?\n/)) {
        const match=line.match(/Ports:\s*(.*)/);
        if (!match) continue;
        for (const item of match[1].split(",")) {
          const p=item.trim().match(/^(\d+)\/open\/tcp\/\/([^/]*)\//);
          if (p) ports.push({port:Number(p[1]),protocol:"tcp",service:p[2]||"unknown"});
        }
      }
      finish({ok:code===0,summary:code===0?`Nmap finalizó. Puertos abiertos observados: ${ports.length}.`:"Nmap terminó con un código distinto de cero; revisar el entorno.",ports});
    });
  });
}
