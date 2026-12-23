# KPISecure

Servicio para empresas en Colombia: aplica la Batería de Riesgo Psicosocial del Ministerio del Trabajo, califica, entrega el informe y acompaña el plan de intervención. El software es la herramienta interna del equipo y el portal para clientes.

**Contexto completo:** leer [KPISecure_contexto.md](KPISecure_contexto.md) antes de proponer arquitectura, programar o redactar material (negocio, normativa, datos técnicos de la batería, arquitectura, seguridad, plan por fases y decisiones pendientes). Si ese archivo contradice algo más reciente del repositorio o una instrucción directa de Jeremy, manda lo más reciente.

## Reglas que no se deben romper

1. **No construir un formulario en línea para que el trabajador responda la batería.** La aplicación virtual solo se permite con la herramienta del Ministerio (SIRPSI; Res. 2764 de 2022, art. 4, parágrafo). Se aplica en papel, presencial, o en SIRPSI cuando exista.
2. **La calificación es determinista; nunca se usa IA para puntajes ni niveles de riesgo.** Bruto → transformado 0–100 → baremos oficiales. Reproducible y auditable.
3. **La empresa cliente nunca ve datos individuales.** Solo agrupados, ocultando grupos de menos de 4 personas. Lo individual es historia clínica ocupacional y lo custodia el psicólogo o la IPS.
4. **Datos comerciales y clínicos separados.** Leads, campañas y WhatsApp viven en el CRM (GoHighLevel); ninguna herramienta comercial recibe respuestas ni resultados.
5. **La IA solo recibe datos agregados y sin nombres**, y produce un borrador que el psicólogo revisa y firma. El proveedor no debe entrenar con esos datos.
6. **No afirmar certificaciones ISO que no se tienen.** ISO 45001, 45003 y 27001: "alineados con", nunca "certificados".
7. **No vender ni modificar los instrumentos de la batería.** Se cobra el servicio, no la batería; la redacción de las preguntas no se cambia.
8. **Pocas dependencias.** Justificar cada librería de terceros antes de agregarla.

## Estado

- Fase 0 (validación normativa y de datos) aún abierta; ver secciones 8 y 10 del contexto para el plan y las decisiones pendientes.
- Stack recomendado, sin confirmar: Java 21 + Spring Boot (monolito modular, hexagonal), Thymeleaf + htmx, PostgreSQL con RLS y esquema clínico cifrado.
- Primera versión: importar el Excel del aplicativo oficial de calificación, no construir motor propio todavía.
- Los datos del DOCX de especificaciones y los baremos de la plantilla PPTX tienen errores: verificar siempre contra los manuales oficiales.
