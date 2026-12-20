# AEGIS – Web Application Security Assessment Platform

**Plataforma de diagnóstico preventivo de seguridad para aplicaciones web.**

AEGIS es un proyecto orientado a la evaluación preventiva de seguridad en aplicaciones web, cuyo propósito es facilitar la identificación de riesgos, la organización de hallazgos técnicos y la generación de recomendaciones para fortalecer la seguridad de los sistemas evaluados.

El proyecto busca centralizar el proceso de evaluación mediante una interfaz web y una arquitectura fullstack que permita gestionar los resultados de las pruebas de seguridad.

## Objetivo

Desarrollar una plataforma que facilite el diagnóstico de seguridad de aplicaciones web, permitiendo identificar posibles vulnerabilidades, priorizar riesgos y realizar seguimiento de las medidas correctivas.

## Funcionalidades y enfoque

- Evaluación preventiva de aplicaciones web.
- Reconocimiento de servicios y puertos.
- Revisión de cabeceras HTTP.
- Análisis de seguridad mediante herramientas especializadas.
- Organización y clasificación de hallazgos.
- Priorización de riesgos.
- Generación de recomendaciones.
- Verificación de correcciones mediante nuevas evaluaciones.

## Metodología

AEGIS se estructura en cuatro etapas:

1. **Detectar:** identificar posibles riesgos y debilidades de seguridad.
2. **Priorizar:** clasificar los hallazgos según su impacto y nivel de riesgo.
3. **Recomendar:** proponer medidas correctivas y controles de seguridad.
4. **Verificar:** comprobar la aplicación de las correcciones mediante nuevas pruebas.

## Tecnologías

### Frontend
- React
- Vite
- JavaScript
- Tailwind CSS

### Backend
- Node.js
- Express

### Base de datos
- MongoDB

### Herramientas de seguridad
- Kali Linux
- Nmap
- cURL
- OWASP ZAP

## Arquitectura general

AEGIS contempla una arquitectura cliente-servidor:

- La interfaz web permite gestionar las evaluaciones y visualizar los resultados.
- El backend administra las solicitudes y la lógica de procesamiento.
- MongoDB permite almacenar información de evaluaciones, hallazgos y evidencias.
- Las herramientas de seguridad permiten realizar pruebas técnicas en entornos autorizados.

## Entorno de pruebas

El proyecto está orientado a laboratorios controlados y aplicaciones propias o cuyo análisis haya sido expresamente autorizado.

## Estado del proyecto

AEGIS se encuentra en etapa de desarrollo e integración. Su arquitectura, enfoque metodológico y herramientas principales están definidos, mientras se continúa trabajando en la integración de sus componentes y funcionalidades.

## Autor

**Freddy Saldivia**
**Johannes Mardones**
**Darling Ulloa**

Proyecto de desarrollo y ciberseguridad.

## Aviso de uso

AEGIS está destinado exclusivamente a actividades educativas, investigación y evaluaciones de seguridad autorizadas. El uso de la plataforma debe respetar la legislación vigente y los permisos correspondientes sobre los sistemas evaluados.
