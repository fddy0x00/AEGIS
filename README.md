# AEGIS MVP 2.0

Prototipo académico para evaluación preventiva de aplicaciones web en laboratorios propios o con autorización expresa.

## Requisitos
- Node.js LTS (18.18+ recomendado; Node 20 LTS recomendado).
- MongoDB local o MongoDB Atlas.
- Nmap instalado en el equipo donde se ejecuta el backend (solo si se habilitará el escaneo).
- OWASP ZAP para generar el informe JSON que se importará.

## Instalación
1. En `server/`, copia `.env.example` como `.env`.
2. Configura `MONGODB_URI` con tu conexión existente. No compartas el `.env`.
3. Instala dependencias desde la raíz: `npm install`, `npm --prefix server install` y `npm --prefix client install`.
4. Ejecuta `npm run dev`.
5. Abre `http://127.0.0.1:5173`. API: `http://127.0.0.1:4000/api/health`.

## Herramientas
- **Nmap:** desactivado por defecto. Para activarlo, instala Nmap, define `SCAN_ENABLED=true` y configura `ALLOWED_TARGETS=127.0.0.1,localhost` en `server/.env`. Añade solo hosts/IP de laboratorio controlados por ti. Reinicia el backend. El escaneo usa TCP connect, puertos limitados, sin NSE y con timeout.
- **Comprobación HTTP:** realiza una petición HEAD al objetivo registrado y autorizado; registra código de respuesta y presencia/ausencia de seis encabezados de seguridad. La ausencia es una observación preliminar, no una vulnerabilidad confirmada.
- **OWASP ZAP:** ejecuta ZAP de forma manual en el laboratorio y exporta un informe JSON tradicional. En Laboratorio, selecciona la evaluación y usa “Importar informe ZAP”. AEGIS importa alertas, severidad, instancias/evidencia y recomendación.

## Seguridad y alcance
La API valida el host contra `ALLOWED_TARGETS` y exige confirmación de autorización al registrar la evaluación. No expongas el backend a Internet. No se ejecutan pruebas activas de ZAP desde AEGIS: se importa un informe que hayas generado en el laboratorio. Nmap reporta puertos/servicios observados; no confirma por sí solo vulnerabilidades.

## Limitaciones conocidas
- La comprobación HTTP usa método HEAD; algunos servidores no responden igual a GET. Verifica manualmente antes de concluir.
- El importador está orientado al formato JSON tradicional de ZAP (`site[].alerts[]`).
- El retest comparativo formal y la autenticación multiusuario quedan fuera de esta versión del MVP.
