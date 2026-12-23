# KPISecure: contexto completo del proyecto

> Documento de contexto para Claude Code. Resume todo lo trabajado en una conversación con Claude entre el 9 y el 22 de diciembre de 2026: el análisis del negocio, la normativa, el tablero de Miro, la arquitectura propuesta, la seguridad, las piezas de marketing y las decisiones pendientes.
> Última verificación de fuentes oficiales: 22 de diciembre de 2026.
> Si algo de este documento contradice un archivo más reciente del repositorio o una instrucción directa de Jeremy, manda lo más reciente.

---

## 0. Reglas que no se deben romper al programar

Estas reglas salen de la normativa colombiana y de las decisiones de diseño tomadas. Son lo más importante del documento.

1. **No construir un formulario en línea para que el trabajador responda la batería.** La Resolución 2764 de 2022 (art. 4, parágrafo) dice que la aplicación virtual solo se puede hacer con la herramienta que publique el Ministerio del Trabajo (SIRPSI). Al 22 de diciembre de 2026 SIRPSI sigue como "próximamente" en el sitio oficial. La aplicación se hace en papel, de forma presencial, o en SIRPSI cuando exista.
2. **La calificación es determinista. Nunca se usa IA para calcular puntajes ni niveles de riesgo.** Puntaje bruto, luego transformado de 0 a 100, luego comparación con los baremos oficiales. El resultado debe ser reproducible y auditable.
3. **La empresa cliente nunca ve datos individuales.** Solo ve resultados agrupados, y se ocultan los grupos de menos de 4 personas. Las respuestas individuales son historia clínica ocupacional y las custodia el psicólogo o la IPS (Res. 2764, art. 5). La empresa no puede tener copia.
4. **Los datos comerciales y los clínicos van separados.** Leads, campañas y WhatsApp viven en el CRM (GoHighLevel). Ninguna herramienta comercial recibe respuestas ni resultados.
5. **La IA solo recibe datos agregados y sin nombres**, y lo que produce es un borrador que el psicólogo revisa y firma. El proveedor de IA no debe entrenar con los datos enviados.
6. **No afirmar certificaciones ISO que no se tienen.** ISO 45001, 45003 y 27001 se mencionan como "alineados con", nunca como "certificados".
7. **No vender ni modificar los instrumentos de la batería.** Son de uso libre y gratuito, no se puede cambiar su redacción, y comercializarlos tiene sanción. Se cobra el servicio, no la batería.
8. **Pocas dependencias.** Cada librería de terceros es una posible puerta de entrada (ver sección 7). Antes de agregar una dependencia, justificarla.

---

## 1. El negocio

**Qué es.** KPISecure (nombre de trabajo) es un servicio para empresas en Colombia: aplica la **Batería de Instrumentos para la Evaluación de Factores de Riesgo Psicosocial** del Ministerio del Trabajo a sus trabajadores, califica los resultados, entrega el informe y acompaña el plan de intervención.

**Por qué hay demanda.** La batería es obligatoria para todos los empleadores (Res. 2764 de 2022) y se repite:
- **cada año** si el riesgo intralaboral (forma A o B) sale alto o muy alto;
- **cada 2 años** si sale medio o bajo (Res. 2764, art. 3).

Eso genera ingreso recurrente: cada cliente vuelve a los 12 o 24 meses.

**Quién debe aplicarla.** Un experto: psicólogo con posgrado en salud ocupacional y licencia vigente (Res. 2646 de 2008, art. 3, literal p). Si la secretaría de salud del departamento certifica que no hay psicólogos especialistas, puede hacerlo un psicólogo con mínimo 100 horas de capacitación en factores psicosociales. La mayoría de empresas no tiene ese profesional en nómina, y ahí está el negocio.

**Qué es gratis y qué se cobra.**

| Gratis (Ministerio) | Lo que vende KPISecure |
| --- | --- |
| Cuestionarios y manuales de la batería | El psicólogo especialista con licencia que aplica e interpreta |
| Aplicativo oficial para calificar (Excel, 2018) | La logística: agenda, sesiones, consentimientos |
| SIRPSI, cuando lo publiquen (incluiría cargar trabajadores, convocatorias y reportes) | El informe para la empresa y el plan de intervención |
| | Seguimiento: recordatorio a 12/24 meses, portal, manejo de muchas empresas, seguridad |

**Conclusión de negocio:** vender el servicio (por trabajador evaluado, por empresa o por suscripción con reevaluación incluida). El software KPISecure es la herramienta interna del equipo y el portal para clientes, no un producto que compita con las herramientas gratuitas.

**Canal: las ARL.** Las ARL apoyan a sus empresas afiliadas en riesgo psicosocial, así que son competencia y también canal. El equipo ya ejecuta órdenes de servicio para ARL (AXA Colpatria, SURA) con profesionales subcontratados, por ejemplo una psicóloga; por esa vía podrían llegar evaluaciones de la batería.

**Quiénes participan.**
- Jeremy: desarrollador (Full Stack, backend y arquitectura SaaS multi-tenant). Probablemente programa KPISecure.
- Un amigo del equipo armó el tablero de Miro original.
- En una conversación anterior (noviembre de 2026) aparecieron Oswaldo (reunión sobre el software de la batería) y Allison (envió los materiales: un DOCX de especificaciones y una plantilla PPTX de informe). Ver sección 3.
- Falta definir el psicólogo con licencia SST que firma y custodia los resultados.

**Prioridades del equipo:** la funcionalidad y la seguridad importan más que el diseño visual, porque la información es muy personal. Antes de avanzar quieren validar que todo el planteamiento esté bien armado.

---

## 2. Marco normativo (verificado con fuentes)

| Norma | Qué dice y por qué importa |
| --- | --- |
| **Resolución 2764 de 2022** (MinTrabajo) | Adopta la batería como referente obligatorio. Art. 3: periodicidad (anual si alto/muy alto; cada 2 años si medio/bajo). Art. 4: instrumentos (intralaboral, extralaboral, estrés), no se pueden modificar; el parágrafo limita la aplicación virtual a la herramienta del Ministerio, que será la única autorizada. Art. 5: custodia de los instrumentos individuales por la IPS o el psicólogo; forman parte de la historia clínica ocupacional; la empresa nunca guarda copias y solo recibe consolidados. La reproducción o comercialización de los instrumentos se sanciona. |
| **Resolución 2646 de 2008** | Responsabilidades de los actores; define al "experto" (psicólogo con posgrado en salud ocupacional y licencia vigente). |
| **Ley 1090 de 2006** | Ejercicio de la psicología, secreto profesional y custodia. |
| **Ley 1581 de 2012** | Protección de datos personales. Los datos de salud son sensibles y requieren autorización expresa. Hay que avisar a la SIC cuando hay violaciones a los códigos de seguridad. |
| **Circular Externa SIC 002 de 2024** | Reglas para usar IA con datos personales: el tratamiento debe ser idóneo, necesario, razonable y proporcional. |
| **Decreto 1072 de 2015** | Sistema de Gestión de Seguridad y Salud en el Trabajo (SG-SST). |
| **Resolución 3461 de 2025** | Comités de convivencia laboral. El Consejo de Estado (sentencia del 1 de octubre de 2026) anuló las expresiones «contratantes», «contratistas» e «independientes» del art. 2. **No afecta la batería ni la Res. 2764.** |

**Concepto del Ministerio (22 de diciembre de 2025), según Acees Abogados:** SIRPSI estaba en prueba piloto; solo cuando se publique oficialmente en fondoriesgoslaborales.gov.co las empresas podrán aplicar la batería de forma virtual, y no se pueden usar plataformas propias ni de terceros. Otra fuente (SafetYA) habló de SIRPSI "en marcha" desde julio de 2025. **El sitio oficial, revisado el 22 de diciembre de 2026, sigue diciendo "próximamente"** y solo tiene un formulario de preinscripción para psicólogos especialistas en SST con licencia.

**ISO (no son obligatorias para prestar el servicio):**
- **ISO 45001:** SG-SST; es la certificable. Uso en marketing: "apoyamos a empresas con SG-SST o certificadas en ISO 45001".
- **ISO 45003:** directrices para riesgos psicosociales dentro de un sistema ISO 45001; es una guía, no un requisito.
- **ISO/IEC 27001:** seguridad de la información (SGSI). Meta a mediano plazo para la plataforma.
- **ISO/IEC 27701:** privacidad (la sugirió el análisis de ChatGPT).

**Terminología:** SGSI = Sistema de Gestión de Seguridad de la Información (ISO 27001). SG-SST = Sistema de Gestión de Seguridad y Salud en el Trabajo (Decreto 1072). SST = Seguridad y Salud en el Trabajo (no "seguridad social"). En el proyecto aplican los dos sistemas, pero son cosas distintas.

**Recursos oficiales gratuitos** en https://www.fondoriesgoslaborales.gov.co/riesgo-psicosocial-2/ :
- Manuales y cuestionarios de la batería (carpeta `wp-content/uploads/2025/06/`): manual general; manual y cuestionarios intralaboral forma A y B; ficha de datos personales; manual y cuestionario extralaboral; manual y cuestionario de estrés; guía de análisis psicosocial intralaboral; guías de entrevistas semiestructuradas y de grupos focales. **Aquí están el texto de las preguntas, los factores de transformación y los baremos**, que le faltaban al DOCX de especificaciones.
- **Aplicativo de calificación automática** (https://www.fondoriesgoslaborales.gov.co/descargas/): del Ministerio y la Universidad Javeriana, requiere Microsoft Office 2007, archivo `factores-psicosociales.zip` (carga de 2018 aprox.). Califica forma A, forma B, extralaboral y estrés; captura respuestas; genera reportes individuales (combinación de correspondencia Excel/Word) y un informe para el administrador: base en Excel con datos generales, puntaje transformado y nivel de riesgo de cada cuestionario calificado.
- Guía técnica general, protocolo de acciones generales, protocolos por sector económico y protocolos de prevención y actuación (burnout, depresión, estrés postraumático, acoso laboral, estrés agudo, duelo) para la intervención.
- Preinscripción a SIRPSI (formulario de Google, para psicólogos con licencia).

---

## 3. Datos técnicos de la batería

Salen del DOCX "Especificaciones Técnicas para el Desarrollo del Sistema RPS" y de la plantilla PPTX "Informe RPS 2026 – Propuesta nueva plantilla" que Allison envió en noviembre de 2026. **Verificar todo contra los manuales oficiales** antes de programar: el DOCX parece generado con IA (bibliografía "Works cited" en inglés, una palabra en inglés suelta, fuentes de baja calidad) y le faltaban preguntas, factores y baremos.

**Instrumentos:**
- Ficha de datos generales: decide si el trabajador responde la forma A o la B y contra qué baremo se califica; también sirve para filtrar resultados por área, cargo, sexo, antigüedad, etc.
- Intralaboral **forma A**: 123 ítems, para jefes, profesionales y técnicos. 19 dimensiones.
- Intralaboral **forma B**: 97 ítems, para auxiliares y operativos. 16 dimensiones.
- **Extralaboral**: 31 ítems.
- **Estrés**: 31 ítems, con pesos y multiplicadores propios por grupos de ítems (un error en esos grupos daña toda la calificación).
- Dominios intralaborales: liderazgo y relaciones sociales en el trabajo, control sobre el trabajo, demandas del trabajo, recompensas.
- La redacción de las preguntas no se puede cambiar.
- **Preguntas filtro:** "¿atiende clientes o usuarios?" (si es no, se salta demandas emocionales) y "¿es jefe de otras personas?" (si es no, se salta relación con colaboradores). El DOCX dice que no se permiten saltos: es incorrecto.

**Calificación:** puntaje bruto, luego puntaje transformado de 0 a 100 redondeado a un decimal, luego comparación con baremos para obtener el nivel: sin riesgo, bajo, medio, alto, muy alto. Los baremos cambian según la forma (A o B).

**Roles y privacidad según el DOCX:** psicólogo especialista (único que ve datos por persona), administrador de la empresa (solo agrupados), trabajador (firma consentimiento o disentimiento, responde y su acceso se cierra). Retención mínima de 20 años (5 + 15, atribuida a la Res. 839 de 2017), sin borrado físico, auditoría inalterable y cifrado. **El plazo de 20 años está por verificar** con las normas de archivo de historia clínica.

**Reglas de negocio del DOCX:** reevaluación a 12 meses si el riesgo es alto o muy alto, si no a 24; catálogo de 34 acciones de intervención sugeridas (verificar contra la guía técnica oficial).

**La plantilla PPTX (30 diapositivas)** es el entregable final del psicólogo a cada empresa:
- Encabezado: datos de la empresa y del psicólogo (licencia SST, tarjeta profesional, firma), objetivos, normatividad.
- Población: cuántos respondieron forma A (y cuántos son jefes), forma B, total, y disentimientos.
- Resultados por forma: nivel intralaboral, extralaboral, estrés y total; resultado por dominio; tabla de dimensiones con puntaje y nivel; dimensiones a intervenir primero.
- Resultados generales de la empresa combinando A y B: la plantilla dice que es una adaptación de COMFAMA, no del Ministerio. **Falta saber cómo se calcula.**
- Población susceptible: trabajadores que entran al Sistema de Vigilancia Epidemiológica.
- Recomendaciones: periodicidad (1 o 2 años según el intralaboral de A y B), herramientas para profundizar y plan de acción, que vive en un Excel aparte, "Análisis RPS 2026".
- Trae las tablas de baremos completas (diapositivas 10, 11, 17 y 18) con errores de digitación: en la 17 dice "39,7- 479" (debería ser 47,9) y en la 18 "17,8. 24,2".
- **Regla de confidencialidad:** si un grupo tiene menos de 4 personas evaluadas, no se muestran sus resultados (diapositivas 14 y 21).

**Pendiente de conseguir:** un informe real ya calificado (para validar números), el Excel "Análisis RPS", el método de COMFAMA para combinar A y B, y saber si el software será solo para uso interno o para vender a otros psicólogos (cambia la arquitectura).

---

## 4. El tablero de Miro

URL: https://miro.com/app/board/uXjVEVh97eM=/ (estado del 9 de diciembre de 2026; el equipo pudo cambiarlo después).

### 4.1 Lo que armó el amigo (contenido original, se conserva todo)

**Arquitectura general – Promoción:**
- Landing page → Google Ads → SEO → "Primeros leads con descuento (hook de dirección y atracción publicitaria)".
- Landing → "Información general de la página" → tarjeta de ISO con la etiqueta "(legalidad y veracidad)". Decía "ISO ### ISO ###"; ahora dice "Alineados con: ISO 45001 · SST / ISO 45003 · Riesgo psicosocial / ISO 27001 · Seguridad de la información".
- "Scheduler de citas e interés" → Google Calendar y Zoom API → "Envío de cita a correo electrónico" → "Redireccionamiento a redes sociales y número de contacto".
- "Form para leads por interés de ser comunicados" → "Send WhatsApp Message" e "Información al correo para dar respuesta" → "Envío de información al backend" → "Almacenamiento DB de leads (GHL / Google)". También "API externa pos-comunicación (no-reply)" y "Envío de mensaje a WhatsApp".

**Arquitectura general – Gestión de pruebas ("KPISecure gestión y procesamiento de pruebas"):**
- Pruebas virtuales (teletrabajo) y pruebas presenciales → "Formato existente" → "Pos-agendamiento reunión con empresa después de definición de costos (60/40)" → "Reunión Teams con trabajadores" / "Reunión presencial para realización de pruebas" → "Procesamiento de datos a mano" → "Pos-procesado en Python" → "Procesamiento de datos IA" → "Definición de 1 o más LLM (agentic tasking)" → "Resultados generales", "Resultados individuales", "Recomendaciones IA + gráficas"; "Acceso by ID único por parte de las empresas a sus resultados".
- Nota: "Todas las empresas inscritas se imparten entre una DB multitenancy: tablas para LEADS / CLIENTES ACTUALES (type para clientes fijos y clientes de una vez)".
- Hay un bloque de código vacío ("Code block") encima de "Pruebas virtuales" que alguien agregó sin querer; no pertenece a nada.

**Infraestructura general:** títulos "Tecnicismo de Backend y Front" y "Tecnicismo de hosteo y promoción", más notas "Herramientas y definición de los stacks tanto front como back" y "herramienta de hosting y herramientas de marketing". Estaba vacía.

### 4.2 Reorganización hecha (sin borrar nada del amigo)

Orden de arriba hacia abajo: **Leyenda → 1. Arquitectura general → 2. Infraestructura general → 3. Seguridad de la información.** Fondos en gris claro y blanco para que resalten los colores de las tarjetas.

**Código de colores:**

| Color | Significado |
| --- | --- |
| Amarillo `#fff6b6` | Proceso: pasos del flujo y notas del equipo |
| Azul `#c6dcff` | Tecnología: herramientas, canales e integraciones (Google Ads, SEO, Calendar, Zoom, GHL, Python, LLM, API) |
| Verde `#adf0c7` | Requisito: normas y obligaciones (ISO, Res. 2764, consentimiento, custodia, Ley 1581) |
| Rojo `#ffc6c6` | Seguridad: controles para proteger datos (incluye "Acceso by ID único") |
| Morado `#dedaff` | Por confirmar: decisiones pendientes (SIRPSI, backend, frontend, servidores) |

**Tarjetas agregadas por Claude:**
- Promoción: "Norma base: Res. 2764 de 2022 y Res. 2646 de 2008"; "Credibilidad: licencia SST y tarjeta profesional del psicólogo"; "Ley 1581: política de datos y autorización en cada formulario".
- Gestión de pruebas: "Virtual: solo con SIRPSI del Ministerio. Confirmar con abogado" (morado); "Consentimiento informado firmado antes de aplicar"; "Motor de calificación: baremos oficiales, sin IA"; "Login con 2FA. La empresa solo ve grupos de 4 o más"; "IA: solo datos agregados y sin nombres; firma el psicólogo"; "Plan de intervención y aviso de reevaluación (12 o 24 meses)"; "Custodia del psicólogo. La empresa nunca ve lo individual"; "Informe automático PPTX y PDF con la plantilla RPS".
- Infraestructura: "Backend por decidir: Java + Spring Boot (recomendado) o NestJS"; "Frontend por decidir: Thymeleaf + htmx (recomendado) o Angular / Next.js"; "PostgreSQL con RLS por empresa y esquema clínico cifrado"; "Hosting: nube con backups automáticos (AWS, GCP o Azure), no plan Hobby"; "GoHighLevel: landing, CRM, agenda y WhatsApp sin programarlos".
- Seguridad (sección nueva):
  - Por qué importa: Colombia, ~4.090 ataques por empresa a la semana (Check Point Research); salud, filtraciones más caras, USD 6,64 millones en promedio (IBM 2026); librerías de terceros, ~15 % de las filtraciones (IBM 2025).
  - Normas que aplican: Ley 1581 (datos de salud sensibles, autorización expresa); servidores fuera de Colombia, revisar con abogado; Circular SIC 002 de 2024; incidente de seguridad, avisar a la SIC; ISO 27001 como guía del SGSI.
  - Controles técnicos: dos bases (comercial en GHL y clínica cifrada); roles y 2FA (admin sin acceso clínico); auditoría no editable; cifrado en tránsito (HTTPS) y en reposo; respaldos cifrados y pruebas de restauración; proveedor de IA que no entrene con los datos; pocas dependencias y escaneo automático de vulnerabilidades; contraseñas y llaves en un gestor de secretos.
  - Por confirmar: ¿en qué país quedan los servidores?; ¿quién es responsable y quién encargado de los datos?

---

## 5. Análisis del planteamiento original

### 5.1 Problemas encontrados en el tablero

1. **La calificación no es trabajo para una IA.** El flujo "a mano → Python → IA → varios LLM" se reemplaza por un cálculo fijo y validado (o por el aplicativo oficial; ver 6.6).
2. **Teams o Zoom no son el lugar donde se responde.** Sirven para la sesión informativa; las respuestas quedan en papel o en SIRPSI.
3. **El acceso por ID único no es seguro** y la empresa solo puede ver agrupados.
4. **Leads y resultados no deben compartir base de datos.**
5. **El recuadro "ISO ###"** apuntaba a lo equivocado: la credibilidad sale de la norma colombiana y de la licencia del psicólogo.
6. Falta definir qué significa el "60/40" (¿anticipo y saldo, o reparto entre socios?).

### 5.2 Comparación con el análisis de ChatGPT del amigo

**Coinciden:** separar el CRM de los datos psicosociales; motor de calificación determinista y la IA solo interpreta estadísticas anonimizadas con revisión del psicólogo; multitenancy en PostgreSQL con tenant ID, RLS, RBAC y pruebas de aislamiento; la empresa no ve individuales; la aplicación virtual depende de la herramienta oficial; empezar con monolito modular; validación normativa como primer paso.

**Lo que aportó ChatGPT y se adoptó:** una capa SGSI transversal (IAM, cifrado, auditoría, backups, privacidad) con ISO 27001/27701 como marco; roles más finos (super admin sin acceso clínico por defecto, coordinador SST, auditor, equipo comercial; el trabajador puede recibir sus propios resultados por el canal del psicólogo); dos modelos de cobro (pago por evaluación para clientes de una vez y suscripción con panel, histórico y alertas de reevaluación); un ejemplo de panel empresarial (válido si respeta el mínimo de 4 personas por grupo).

**En lo que no se está de acuerdo:**
- Stack: Next.js + NestJS + Python/FastAPI + Redis/BullMQ (+ Pandas) son tres entornos y una cola para un cálculo de milisegundos (250 trabajadores son menos de 50.000 respuestas). ChatGPT lo eligió suponiendo experiencia en Python y React.
- Su módulo "Gestión de evaluaciones" incluye "Aplicación", lo que contradice su propia advertencia sobre la aplicación virtual.
- Sus notas (9/10, 4/10) no salen de ningún análisis de mercado ni de costos.
- Le faltaban: custodia y prohibición de copias para la empresa, el perfil exigido al psicólogo, el umbral de 4 personas, los errores de los baremos, la periodicidad como motor de ingresos y el riesgo de poner "ISO" sin certificación.

---

## 6. Arquitectura propuesta

### 6.1 Capas del servicio

1. **Comercial (se compra, no se programa): GoHighLevel.** Landing, Google Ads y SEO, formulario de leads, agenda (con Google Calendar y Zoom si hace falta), correo, WhatsApp, embudo de ventas y contrato. Alternativa: landing estática (Astro) con automatizaciones en n8n.
2. **Aplicación de la batería (fuera de KPISecure):** presencial en papel, con sesión informativa por Teams o en la sede; o en SIRPSI cuando se publique (importación si SIRPSI lo permite).
3. **KPISecure, motor y datos (se construye):** empresas (tenants), ciclos de evaluación, trabajadores, consentimientos; captura (digitación de hojas o importación); calificación; revisión y firma del psicólogo; informes PPTX y PDF desde la plantilla RPS; base clínica cifrada (solo la ve el psicólogo); borrador de recomendaciones con IA (opcional, solo datos agregados).
4. **KPISecure, portal de la empresa (se construye):** consolidados por grupo (4 o más personas), plan de intervención con seguimiento y aviso de la próxima evaluación (12 o 24 meses). Ese aviso reabre la venta.

### 6.2 Roles y permisos

| Rol | Puede ver | No puede ver |
| --- | --- | --- |
| Psicólogo evaluador | Fichas, respuestas, puntajes e informes individuales de sus evaluaciones; consolidados | Empresas que no evalúa |
| Administrador de la empresa cliente | Consolidados por área o cargo con 4 o más personas, plan de intervención, fechas de la próxima evaluación | Cualquier dato individual |
| Coordinador SST de la empresa | Indicadores colectivos y planes de intervención | Datos individuales |
| Trabajador | Su consentimiento, el aviso de privacidad y sus propios resultados entregados por el psicólogo | Resultados de otros |
| Soporte / super admin de KPISecure | Datos operativos (empresas, agendas, facturación) | Respuestas y resultados individuales (sin acceso clínico por defecto) |
| Equipo comercial | Leads, contratos y cotizaciones (en el CRM) | Todo lo clínico |
| Auditor | Registros de seguridad y cumplimiento autorizados | Contenido clínico |

### 6.3 Separación de datos

- **Comercial** (fuera de KPISecure, en GHL): leads, campañas, conversaciones.
- **Operativo:** empresas, sedes, áreas, ciclos de evaluación, agenda, contratos.
- **Clínico** (esquema aparte, cifrado, solo rol psicólogo): ficha de datos generales, consentimientos, respuestas, puntajes por dimensión, informes individuales.
- **Consolidado:** resultados agregados por grupo ya filtrados por el umbral. Es lo único que llega al portal de la empresa.

### 6.4 Entidades principales

| Entidad | Para qué sirve |
| --- | --- |
| Empresa (tenant) | Cliente que contrata; aísla sus datos con seguridad por fila en PostgreSQL |
| Ciclo de evaluación | Cada aplicación de la batería a una empresa: fecha, psicólogo responsable, nivel de riesgo resultante |
| Trabajador | Persona evaluada en un ciclo, con área y tipo de cargo (decide forma A o B) |
| Consentimiento | Aceptación o disentimiento firmado, con fecha y versión del texto |
| Respuesta | Cada ítem contestado, con origen (papel digitado o importado) y quién lo digitó |
| Resultado individual | Puntaje bruto, transformado y nivel por dimensión, dominio y total |
| Informe | Documento generado, firmado por el psicólogo, versionado |
| Plan de intervención | Acciones por dimensión en riesgo, responsables y seguimiento |
| Registro de auditoría | Quién vio, cambió o exportó qué y cuándo; no editable |

Otras reglas: sin borrado físico (borrado lógico y respaldos cifrados); el psicólogo o la IPS es el responsable de la custodia y KPISecure actúa como encargado del tratamiento (por escrito en contrato y política de datos); guardar datos en una nube fuera de Colombia es transferencia internacional y debe quedar cubierto en la autorización del titular.

### 6.5 Stack recomendado (decisión pendiente)

La prioridad es seguridad y funcionalidad, no diseño, con pocas dependencias:

- **Backend:** Java 21 + Spring Boot como monolito modular con arquitectura hexagonal. Spring Security con segundo factor de autenticación (o Keycloak), Spring Data, Flyway. Un solo servicio.
- **Pantallas:** HTML generado en el servidor con **Thymeleaf + htmx** (htmx es un solo archivo de JavaScript, sin npm ni compilación). Se descartó Angular + PrimeNG, que se había recomendado al principio, porque trae cientos de paquetes npm y no hace falta para formularios y tablas.
- **Base de datos:** solo PostgreSQL gestionado; RLS por empresa; esquema clínico aparte con columnas cifradas; sin Redis, colas ni microservicios al inicio.
- **Archivos:** almacenamiento tipo S3 (MinIO o del proveedor) para consentimientos escaneados e informes, cifrado y con enlaces firmados que vencen.
- **Informes:** Apache POI para llenar la plantilla PPTX y convertirla a PDF.
- **Vigilancia de dependencias:** Dependabot u OWASP Dependency-Check.
- **Hosting:** nube con base gestionada, respaldos automáticos y recuperación a un punto en el tiempo (AWS, GCP o Azure; la región se decide con el abogado). No usar el plan Hobby de Railway.
- **IA:** un solo modelo por API, con la guía técnica del Ministerio como contexto; entrega un borrador que el psicólogo edita y firma. Nada de agentes en la primera versión.
- **Alternativa si programa alguien de Python:** Django + htmx (trae login, permisos, panel de administración y protección CSRF).

Habilidades de Jeremy (para elegir el stack): Java 21 y Spring Boot con arquitectura hexagonal, CQRS, DDD y patrón Mediator; PostgreSQL avanzado (multi-esquema, RLS, JSONB, Flyway); Spring Security (JWT, BCrypt, RBAC granular); Redis, Kafka, Docker/Compose, Apache APISIX, MinIO; observabilidad con Prometheus, Grafana, Loki y Jaeger; Angular standalone con NgRx, Signals y PrimeNG; PWA offline-first con IndexedDB. Sabe Python y Go a nivel personal o académico.

### 6.6 Cambio de enfoque después de revisar el sitio oficial

Como el Ministerio ya ofrece gratis un aplicativo de calificación y SIRPSI incluirá reportes, **el motor de calificación propio deja de ser el primer paso**:
- Primera versión: calificar con el aplicativo oficial y que KPISecure **importe su Excel** ("informe para el administrador") para armar el informe, el portal y los recordatorios. Revisar si ese Excel trae el detalle por dimensión; lo mismo con SIRPSI cuando salga.
- Si luego se construye un motor propio, el aplicativo oficial sirve de **oráculo de pruebas**: con los mismos cuestionarios, KPISecure debe dar los mismos puntajes.
- El valor diferencial está en manejar muchas empresas, el informe rápido con la plantilla, el plan de intervención, el seguimiento, el portal y la seguridad.

---

## 7. Seguridad: por qué importa y qué hacer

**Datos de contexto (con fuente):**
- Colombia: las empresas reciben en promedio ~4.090 ataques por semana, segundo lugar en América Latina después de Brasil (Check Point Research, vía Noticias RCN).
- En Colombia las pequeñas empresas son las principales víctimas (Portafolio).
- Salud: es el sector con las filtraciones más caras; USD 6,64 millones en promedio frente a USD 4,99 millones del promedio global (IBM Cost of a Data Breach 2026).
- Cadena de suministro: casi el 15 % de las filtraciones entra por ahí, el segundo vector después del phishing (IBM 2025).
- Shai-Hulud 2.0 (21 al 23 de noviembre de 2025): una campaña comprometió cientos de paquetes npm y más de 25.000 repositorios de GitHub en horas (Check Point).

**¿Menos tecnología = más seguro?** En parte: menos piezas reducen el riesgo de la cadena de suministro. Pero muchas filtraciones empiezan por phishing o credenciales robadas, y programar uno mismo el login o el cifrado es peor que usar uno maduro. Regla: pocas piezas, maduras, mantenidas y actualizadas.

**Controles mínimos:** autenticación de dos pasos para psicólogo y empresa; roles con mínimo privilegio; cifrado en tránsito y en reposo; esquema clínico separado y cifrado; auditoría no editable; respaldos cifrados con pruebas de restauración; secretos fuera del código (gestor de secretos); escaneo automático de dependencias; plan de respuesta a incidentes con aviso a la SIC; ISO 27001 como guía del SGSI.

---

## 8. Plan de trabajo

**Fase 0, validación (antes de presupuestar y programar):**
1. Consulta escrita al Ministerio del Trabajo (derecho de petición; gratis, con respuesta por escrito):
   - ¿SIRPSI ya está habilitado para todas las empresas?
   - ¿El psicólogo puede calificar en un software propio las respuestas aplicadas en papel?
   - ¿Una plataforma de terceros puede guardar esos datos como encargada?
2. Revisarlo con un abogado de SST.
3. Definir el psicólogo con licencia SST que firma y custodia (y que haga la preinscripción a SIRPSI).
4. Conseguir un informe real calificado y el Excel "Análisis RPS"; descargar los manuales oficiales y el aplicativo de calificación.
5. Confirmar el umbral de 4 personas, corregir los baremos de la plantilla y aclarar cómo se combinan A y B.

**Fase 1, operación básica:** GoHighLevel configurado (landing, formulario, agenda, WhatsApp). En KPISecure: empresas, ciclos, trabajadores, consentimientos, importación del Excel del aplicativo oficial (o digitación de hojas), informe en PPTX y PDF. Se avanza cuando los números coinciden con un informe real.

**Fase 2, portal de la empresa:** consolidados con umbral, plan de intervención con seguimiento, recordatorio automático de reevaluación y registro de auditoría.

**Fase 3, crecimiento:** borrador de recomendaciones con IA, integración con SIRPSI si permite exportar, camino hacia ISO 27001. Una aplicación en línea propia solo si la norma llega a permitirla.

---

## 9. Material ya producido

- **Documento "KPISecure — Análisis del negocio y base para la propuesta"** (Claude Docs): https://claude.ai/artifact/34xesKfyz3HwYXsJkNeBQg . Ojo: su sección de tecnología todavía recomienda Angular + PrimeNG y el motor de calificación como primer paso; este archivo lo reemplaza en esos puntos.
- **Animación `KPISecure_animacion.mp4`** (49,5 s, 1920×1080, 30 fps, sin sonido), hecha con Python + pycairo + ffmpeg. Escenas: intro; 1) la empresa necesita evaluar (Res. 2764) y encuentra el anuncio; 2) landing, formulario y confirmaciones por WhatsApp y correo; 3) propuesta, firma y fecha de aplicación; 4) consentimiento y cuestionarios en papel con la psicóloga; 5) digitación, calificación con baremos y datos cifrados; 6) informe firmado (PDF/PPTX) y portal con resultados por grupo ("Gerencia (3)" oculto); 7) plan de intervención y aviso de próxima evaluación; cierre. Empresa de ejemplo: "Logística Caribe S.A.S." (ficticia).
- **Lienzo de diseño "KPISecure · Piezas para Instagram"**: https://claude.ai/artifact/L1cGs9P8t62sseKxYFHtKn
  - Post 1 (4:5): "¿Ya evaluaste el riesgo psicosocial de tu equipo?"
  - Post 2: "Tu evaluación en 4 pasos" (agenda, aplicación, calificación, informe).
  - Post 3: "Lo que responde tu equipo queda protegido".
  - Historia: precio de lanzamiento para las primeras empresas.
  - Historia: "¿Cada cuánto debes evaluar?" (cada año / cada 2 años).
  - Anuncio cuadrado: "Evaluación de riesgo psicosocial sin enredos".
  - Ideas de logo: escudo con pulso, mente protegida, escudo de indicadores, monograma K, grupo protegido, diálogo verificado.
  - Marcadores por llenar: `[TU NÚMERO]` (WhatsApp), `[X] %` (descuento), `[N]` (primeras empresas).
- **Identidad visual provisional:** verde azulado `#0FA897` / `#14B8A6`, azul oscuro `#16263D`, ámbar `#F5A524`, fondo `#F2F5F7`; tipografías Poppins (títulos) e Inter (texto). El escudo con check **no es el logo definitivo**: Jeremy lo va a diseñar.

---

## 10. Decisiones pendientes

- [ ] Qué significa el "60/40" (anticipo y saldo, o reparto entre socios).
- [ ] Modelo de cobro: por trabajador, por empresa o suscripción con reevaluación incluida.
- [ ] Quién custodia los resultados: IPS o psicólogo independiente con licencia SST.
- [ ] KPISecure solo para el servicio propio, o también para vender a otros psicólogos.
- [ ] Stack definitivo: Java + Spring Boot + Thymeleaf/htmx (recomendado) o alternativa.
- [ ] País y región de los servidores; quién es responsable y quién encargado de los datos.
- [ ] Estado real de SIRPSI y respuesta del Ministerio a la consulta.
- [ ] Si se puede digitar el papel en un software propio (o solo en el aplicativo oficial).
- [ ] Qué trae exactamente el Excel del aplicativo oficial (¿detalle por dimensión?).
- [ ] Método de COMFAMA para combinar formas A y B.
- [ ] Plazo de conservación de los datos clínicos (¿20 años?).
- [ ] Logo definitivo, número de WhatsApp, descuento de lanzamiento.

---

## 11. Glosario

- **Batería / RPS:** Batería de Instrumentos para la Evaluación de Factores de Riesgo Psicosocial.
- **Forma A / Forma B:** cuestionarios intralaborales para jefes, profesionales y técnicos (A) y para auxiliares y operativos (B).
- **Baremo:** tabla de referencia que convierte un puntaje transformado en nivel de riesgo.
- **SIRPSI:** Sistema de Información de Riesgo Psicosocial, la herramienta virtual oficial del Ministerio (aún no publicada).
- **SST / SG-SST:** Seguridad y Salud en el Trabajo / su sistema de gestión (Decreto 1072).
- **SGSI:** Sistema de Gestión de Seguridad de la Información (ISO 27001).
- **ARL:** Administradora de Riesgos Laborales. **IPS:** Institución Prestadora de Servicios de Salud.
- **HCO:** historia clínica ocupacional.
- **SVE:** Sistema de Vigilancia Epidemiológica.
- **SIC:** Superintendencia de Industria y Comercio (autoridad de protección de datos).
- **GHL:** GoHighLevel (CRM y automatización comercial).
- **RLS:** Row Level Security de PostgreSQL.

---

## 12. Fuentes

- Resolución 2764 de 2022: https://cancilleria.gov.co/normograma/compilacion/docs/resolucion_mtra_2764_2022.htm y https://normograma.mintic.gov.co/mintic/compilacion/docs/resolucion_mtra_2764_2022.htm
- Resolución 2646 de 2008: https://cancilleria.gov.co/normograma/compilacion/docs/resolucion_minproteccion_2646_2008.htm
- Fondo de Riesgos Laborales, riesgo psicosocial (manuales, SIRPSI, normatividad): https://www.fondoriesgoslaborales.gov.co/riesgo-psicosocial-2/
- Aplicativo de calificación: https://www.fondoriesgoslaborales.gov.co/descargas/
- Sentencia del Consejo de Estado, 1 de octubre de 2026 (Res. 3461 de 2025): https://www.fondoriesgoslaborales.gov.co/wp-content/uploads/2026/12/Sentencia-del-Consejo-de-Estado-del-1-de-octubre-de-2026-Radicado-11001.03.25.pdf
- Concepto del Ministerio sobre aplicación virtual (Acees Abogados): https://aceesabogados.com/2026/03/26/aplicacion-virtual-de-la-bateria-de-riesgo-psicosocial/
- SIRPSI (SafetYA): https://safetya.co/producto/conferencia-lanzamiento-sirpsi/
- Circular Externa SIC 002 de 2024: https://cancilleria.gov.co/sites/default/files/Normograma/docs/circular_superindustria_0002_2024.htm
- Guía de uso responsable de IA y datos personales (Cuatrecasas): https://www.cuatrecasas.com/es/latam/tecnologia-medios-digitales/art/guia-uso-responsable-ia-datos-personales-colombia
- ISO 45003 (DNV): https://www.dnv.com/ar/services/iso-45003-seguridad-y-salud-psicologicas-en-el-trabajo-204058/
- Ciberataques en Colombia (Check Point, vía Noticias RCN): https://www.noticiasrcn.com/economia/ciberataques-colombia-empresas-cifras-1058644
- Ciberataques y pequeñas empresas (Portafolio): https://www.portafolio.co/mas-contenido/colombia-es-el-segundo-pais-de-latinoamerica-en-recibir-mas-intentos-de-ciberataque-asi-se-puede-proteger-488237
- IBM Cost of a Data Breach 2026 (salud): https://www.chiefhealthcareexecutive.com/view/cost-of-breaches-healthcare-still-leads-all-sectors-and-ai-is-used-in-more-attacks
- IBM Cost of a Data Breach 2025 (vectores): https://cyberscoop.com/ibm-cost-data-breach-2025/
- Shai-Hulud 2.0 (Check Point): https://blog.checkpoint.com/research/shai-hulud-2-0-inside-the-second-coming-the-most-aggressive-npm-supply-chain-attack-of-2025/

> Nada de este documento es asesoría legal. Los puntos normativos deben confirmarse con un abogado de SST y con el psicólogo responsable.
