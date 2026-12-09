/* ==========================================================================
   ALDEMAR HERNÁNDEZ — BILINGUAL BROCHURE INTERACTIONS (EN / ES)
   ========================================================================== */

(() => {
  'use strict';

  const translations = {
    en: {
      ticker:
        'AGENT TAKEOVER  •  TOKEN COST CUTS  •  GUARDRAILS & EU AI ACT  •  FRACTIONAL HEAD OF AI  •  CLAUDE CODE WORKSHOPS',
      'nav.status': 'Madrid · B2B Remote',
      'nav.approach': 'Problems I fix',
      'nav.services': 'Services',
      'nav.work': 'Results',
      'nav.contact': 'Contact',
      'nav.blog': 'Writing',
      'blog.tag': 'WRITING',
      'blog.title': 'Notes from the field.',
      'blog.all': 'All posts ↗',
      'blog.p1.summary': 'Why vendor-built agents get stranded, a seven-question takeover checklist, and what a takeover involves.',

      'hero.wordBack': 'AGENTS',
      'hero.wordFront': 'IN PRODUCTION',
      'hero.rate': "From US$150/hour · remote from Madrid (CET)",
      'hero.bio':
        'I take over, fix and run AI agents in production for engineering teams in the US and Europe.',
      'hero.ctaPrimary': 'Book a 30-min call',
      'hero.ctaSecondary': 'Services &amp; prices',

      'clarity.tag': 'BROCHURE 01 / WHY TEAMS CALL ME',
      'clarity.headline': 'AI AGENTS THAT<br />HOLD UP IN PRODUCTION.',
      'clarity.subhead':
        'I spent ten years responsible for industrial equipment that fails expensively. I bring the same habit to AI agents: find how they fail, then put a deterministic check in front of it.',
      'clarity.cta': 'BOOK A 30-MIN CALL',
      'clarity.print': "DOWNLOAD BROCHURE (PDF)",
      'clarity.bottomTicker':
        'CONTRACT-FIRST ARCHITECTURE  •  DETERMINISTIC GUARDRAILS  •  MEASURABLE TOKEN ECONOMICS  •  PRODUCTION OWNERSHIP',

      'pillars.p1.kicker': '01 / VENDOR LOCK-IN',
      'pillars.p1.title': 'NOBODY HERE CAN CHANGE IT',
      'pillars.p1.desc':
        'A vendor team built your agents and moved on. I document them, add tests and hand them to your engineers with an exit plan.',
      'pillars.p2.kicker': '02 / COST',
      'pillars.p2.title': 'THE BILL KEEPS GROWING',
      'pillars.p2.desc':
        'Token spend grows faster than usage. On my last engagement I cut it about 4× across 100M+ tokens a month while keeping task success.',
      'pillars.p3.kicker': '03 / CONTROL',
      'pillars.p3.title': 'ACTIONS NOBODY APPROVED',
      'pillars.p3.desc':
        'Agents that write to production get a validated plan, a pre-execution check and an audit record for every action.',
      'pillars.p4.kicker': '04 / COMPLIANCE',
      'pillars.p4.title': 'AUDITORS ASK FOR EVIDENCE',
      'pillars.p4.desc':
        'For regulated operations I map agent behaviour to EU AI Act evidence, with acceptance criteria that do not depend on the model.',

      'services.tag': "BROCHURE 02 / PRICES",
      'services.title': "Start small,<br /><span class=\"text-champagne\">move fast.</span>",
      'services.subtitle':
        "Prices in US dollars and no big contract to start: a 3-day check for US$750, then hands-on hours with no minimum. If a vendor built your agents, this is the fastest way to own them before you join <a href=\"https://www.gartner.com/en/newsroom/press-releases/2026-09-29-gartner-predicts-70-percent-of-enterprises-will-abandon-agentic-ai-built-by-vendor-forward-deployed-engineering-by-2028\" target=\"_blank\" rel=\"noopener\">the 70% Gartner expects to abandon them by 2028</a>. You own the code from day one.",
      'pricing.deliver': "What you get",
      'pricing.cta': "Book the 30-min call",
      'pricing.p1.time': "Delivered in 3 business days",
      'pricing.p2.time': "Starts within 48 hours · billed weekly",
      'pricing.p2.label': "Typical work and turnaround",
      'pricing.p3.time': "20 hours a month · month to month",
      'pricing.p1.step': "01 · START HERE",
      'pricing.p1.title': "72-hour agent check",
      'pricing.p1.for': "For teams with agents in production that cost too much, fail in ways nobody can explain, or were built by a vendor.",
      'pricing.p1.price': "US$750",
      'pricing.p1.unit': "fixed price",
      'pricing.p1.note': "If it doesn't give you at least one change worth more than US$750, I refund it. Credited in full to your first hours.",
      'pricing.p1.d1': "Cost per task and where the model spend goes, from your logs or billing export",
      'pricing.p1.d2': "The 5 biggest risks, ranked: failure modes, actions nobody approved, vendor lock-in",
      'pricing.p1.d3': "3 quick wins with their estimated monthly savings, ready to implement",
      'pricing.p1.d4': "A 30-minute readout with your team",
      'pricing.p1.d5': "Read-only access is enough, under NDA",
      'pricing.p2.step': "02 · HANDS-ON",
      'pricing.p2.flag': "NO MINIMUM · START IN 48 H",
      'pricing.p2.title': "Hands-on hours",
      'pricing.p2.for': "To fix what the check found, or anything else in your agents, without a big contract.",
      'pricing.p2.price': "US$150",
      'pricing.p2.unit': "per hour",
      'pricing.p2.note': "I quote the hours before each piece of work and the quote is a cap: if it takes longer, the extra hours are on me.",
      'pricing.p2.d1': "Evals in CI that block regressions on one agent · usually 2–3 days",
      'pricing.p2.d2': "Cheaper models and caching behind a quality gate · usually 1 week",
      'pricing.p2.d3': "Policy checks and an audit trail for actions that write to production · 1–2 weeks",
      'pricing.p2.d4': "Handover pack: tests, decision records and a runbook · 3–5 days",
      'pricing.p2.d5': "Delivered as pull requests in your repo, with a short daily update",
      'pricing.p3.step': "03 · ONGOING",
      'pricing.p3.title': "Monthly hours",
      'pricing.p3.for': "For teams that want a senior AI engineer on call without a full-time hire.",
      'pricing.p3.price': "US$2,700",
      'pricing.p3.unit': "per month",
      'pricing.p3.note': "US$135 an hour instead of 150. Unused hours roll over to the next month.",
      'pricing.p3.d1': "Architecture decisions and API contracts written down before code",
      'pricing.p3.d2': "Review of agent changes before they reach production",
      'pricing.p3.d3': "A monthly report on agent cost and reliability",
      'pricing.p3.d4': "Same-business-day replies in US or EU hours",
      'pricing.p3.d5': "Cancel any month, no notice period",
      'pricing.x1.title': "Free with your first 10 hours",
      'pricing.x1.desc': "I set up a2dlc, my open-source verification gates, on one of your repositories, so agent-written changes are checked before they merge.",
      'pricing.x1.price': "FREE",
      'pricing.x2.title': "Claude Code workshop · 1 day",
      'pricing.x2.desc': "One remote day on your own repository for up to 12 engineers: hooks, skills, subagents, MCP and the verification gates that stop agent-written code from merging unchecked.",
      'pricing.x2.price': "US$3,000",

      'process.p1.title': 'Technical Diagnostic',
      'process.p1.desc': "A free 30-minute call to map failure modes, constraints and measurable success criteria.",
      'process.p2.title': 'ADR & Contract Blueprint',
      'process.p2.desc': 'Written architecture decisions, signed API contracts, and explicit risk/cost boundaries.',
      'process.p3.title': 'Gated Production Delivery',
      'process.p3.desc': 'Sandboxed builds, automated evals in CI/CD, and clean handover to your engineers.',

      'track.ribbonLabel': 'INDUSTRIES',
      'track.tag': 'BROCHURE 03 / CLIENT RESULTS',
      'track.title': 'What changed<br /><span class="text-champagne">after I shipped.</span>',
      'track.subtitle':
        'Outcomes of production systems I designed and led in aviation, industrial IoT and software services. Names and references on request.',

      'cases.c1.title': '4× lower token spend on an aviation agent platform',
      'cases.c1.summary':
        'An airline-operations software company needed AI agents it could trust in a regulated setting. As contract Head of AI I set up the AI engineering function, designed the agent platform and its EU AI Act evidence, and cut token spend about 4× across 100M+ tokens a month.',
      'cases.c1.m1': 'Token spend reduction across 100M+ monthly tokens',
      'cases.c1.m2': 'EU AI Act compliance-evidence architecture',
      'cases.c1.m3': 'Multi-tenant AWS departure control platform',
      'cases.c1.m4': 'Legacy monolith modules covered by AI QA strategy',

      'cases.c2.title': 'A factory-floor assistant that answers from live plant data',
      'cases.c2.summary':
        'Plant teams needed answers from live production data, not another dashboard. I co-built a LangGraph multi-agent assistant over live Kafka and Trino streams, with deterministic charts, evals on every release and downtime forecasts at 75% reliability.',

      'cases.c3.title': 'A 20-person AI practice and the ML platform it ran on',
      'cases.c3.summary':
        'A software services firm needed an AI practice that could deliver several client projects at once. I led nearly 20 people across 6 concurrent projects and designed the Kubeflow platform they shipped on, with event-driven services, vector search and computer vision in production.',

      'cases.c4.title': 'Open source: a verification protocol and executable policies for AI agents',
      'cases.c4.summary':
        'a2dlc is an open protocol and state machine that verifies each step an AI coding agent takes before its work is accepted. compiled-policies turns business rules into executable contracts the agents must pass. With both, an internal team can change agent-built systems without a vendor in the loop.',

      'cred.stackTag': 'TOOLS I WORK WITH',
      'cred.s1': 'Agentic AI',
      'cred.s2': 'Guardrails',
      'cred.s3': 'Backend & Cloud',
      'cred.s4': 'Data & ML',
      'cred.bgTag': 'BACKGROUND',
      'cred.t1':
        '<strong>Senior data scientist</strong> at Globant and Rappi: demand forecasting, fraud detection and ETA services.',
      'cred.t2':
        '<strong>University lecturer</strong> in AI, IoT and software engineering (IUSH, ITM). Workshops are taught, not presented.',
      'cred.t3':
        '<strong>Ten years in heavy industry</strong>: maintenance director and electrical lead in steel plants (Ternium, Aceros Industriales). The failure-mode habit comes from here.',
      'cred.t4':
        '<strong>M.Sc. Automation &amp; Industrial Control</strong> (ITM, 2015) · B.Eng. Electromechanical Engineering · papers on fuzzy Petri nets and neural networks.',

      'contact.tag': 'BROCHURE 04 / BOOK A CALL',
      'contact.avail': 'TAKING NEW CLIENTS · REMOTE, US &amp; EU HOURS',
      'contact.headline': 'Need an AI system that<br />actually holds up in <span class="text-accent">production?</span>',
      'contact.sub':
        'Tell me what you are shipping and where it fails or costs too much. The first 30-minute call is free.',
      'contact.copyEmail': 'Copy Email',
      'contact.l1': 'CONTRACTING MODE',
      'contact.v1': 'Independent B2B Contractor · Outside Spain',
      'contact.l5': 'RATE',
      'contact.v5': 'From US$150/hour · invoiced as an independent contractor',
      'contact.l2': 'LOCATION & TIMEZONE',
      'contact.v2': 'Madrid, Spain (CET) · Remote EU & US Overlap',
      'contact.l3': 'LANGUAGES',
      'contact.v3': 'Spanish (Native) · English (Fluent)',
      'contact.l4': 'PROFILES & DOSSIER',
      'contact.cvLink': 'Full CV (PDF) ↗',
      'footer.note': 'Personal Services Brochure · Madrid, Spain',
      toastCopied: 'Email copied: aldemarhernandezg@gmail.com'
    },

    es: {
      ticker:
        'RECUPERACIÓN DE AGENTES  •  MENOS GASTO EN TOKENS  •  GUARDRAILS Y EU AI ACT  •  HEAD OF AI FRACCIONAL  •  TALLERES DE CLAUDE CODE',
      'nav.status': 'Madrid · Remoto B2B',
      'nav.approach': 'Qué resuelvo',
      'nav.services': 'Servicios',
      'nav.work': 'Resultados',
      'nav.contact': 'Contacto',
      'nav.blog': 'Blog',
      'blog.tag': 'BLOG',
      'blog.title': 'Notas de campo.',
      'blog.all': 'Todos los artículos ↗',
      'blog.p1.summary': 'Por qué los agentes construidos por un proveedor quedan abandonados, un checklist de siete preguntas para recuperarlos y en qué consiste una recuperación. Artículo en inglés.',

      'hero.wordBack': 'AGENTES',
      'hero.wordFront': 'EN PRODUCCIÓN',
      'hero.rate': "Desde 150 US$/hora · en remoto desde Madrid (CET)",
      'hero.bio':
        'Recupero, arreglo y opero agentes de IA en producción para equipos de ingeniería de EE. UU. y Europa.',
      'hero.ctaPrimary': 'Agenda 30 minutos',
      'hero.ctaSecondary': 'Servicios y precios',

      'clarity.tag': 'BROCHURE 01 / POR QUÉ ME LLAMAN',
      'clarity.headline': 'AGENTES DE IA QUE<br />AGUANTAN EN PRODUCCIÓN.',
      'clarity.subhead':
        'Pasé diez años a cargo de equipos industriales cuyas fallas salen caras. Llevo el mismo hábito a los agentes de IA: averiguo cómo fallan y les pongo delante un control determinista.',
      'clarity.cta': 'AGENDA 30 MINUTOS',
      'clarity.print': "DESCARGAR BROCHURE (PDF EN INGLÉS)",
      'clarity.bottomTicker':
        'ARQUITECTURA CONTRACT-FIRST  •  GUARDRAILS DETERMINISTAS  •  ECONOMÍA DE TOKENS MEDIBLE  •  PROPIEDAD EN PRODUCCIÓN',

      'pillars.p1.kicker': '01 / DEPENDENCIA DEL PROVEEDOR',
      'pillars.p1.title': 'NADIE AQUÍ PUEDE CAMBIARLO',
      'pillars.p1.desc':
        'Un equipo del proveedor construyó tus agentes y se fue. Los documento, les pongo tests y se los traspaso a tus ingenieros con un plan de salida.',
      'pillars.p2.kicker': '02 / COSTO',
      'pillars.p2.title': 'LA FACTURA NO PARA DE CRECER',
      'pillars.p2.desc':
        'El gasto en tokens crece más rápido que el uso. En mi último proyecto lo bajé unas 4 veces sobre más de 100M de tokens al mes, sin perder tasa de éxito.',
      'pillars.p3.kicker': '03 / CONTROL',
      'pillars.p3.title': 'ACCIONES QUE NADIE APROBÓ',
      'pillars.p3.desc':
        'Los agentes que escriben en producción llevan un plan validado, un chequeo antes de ejecutar y un registro auditable de cada acción.',
      'pillars.p4.kicker': '04 / CUMPLIMIENTO',
      'pillars.p4.title': 'LOS AUDITORES PIDEN EVIDENCIA',
      'pillars.p4.desc':
        'En operaciones reguladas mapeo el comportamiento de los agentes a evidencia del EU AI Act, con criterios de aceptación que no dependen del modelo.',

      'services.tag': "BROCHURE 02 / PRECIOS",
      'services.title': "Empieza pequeño,<br /><span class=\"text-champagne\">avanza rápido.</span>",
      'services.subtitle':
        "Precios en dólares y sin contrato grande para empezar: una revisión de 3 días por US$750 y luego horas sin mínimo. Si un proveedor construyó tus agentes, es la forma más rápida de quedártelos antes de entrar en <a href=\"https://www.gartner.com/en/newsroom/press-releases/2026-09-29-gartner-predicts-70-percent-of-enterprises-will-abandon-agentic-ai-built-by-vendor-forward-deployed-engineering-by-2028\" target=\"_blank\" rel=\"noopener\">el 70 % que según Gartner los abandonará para 2028</a>. El código es tuyo desde el primer día.",
      'pricing.deliver': "Qué recibes",
      'pricing.cta': "Agenda la llamada de 30 min",
      'pricing.p1.time': "Entregada en 3 días hábiles",
      'pricing.p2.time': "Empiezo en 48 horas · se factura cada semana",
      'pricing.p2.label': "Trabajos típicos y plazo",
      'pricing.p3.time': "20 horas al mes · mes a mes",
      'pricing.p1.step': "01 · EMPIEZA AQUÍ",
      'pricing.p1.title': "Revisión de agentes en 72 horas",
      'pricing.p1.for': "Para equipos con agentes en producción que cuestan demasiado, fallan sin que nadie sepa por qué o los construyó un proveedor.",
      'pricing.p1.price': "US$750",
      'pricing.p1.unit': "precio fijo",
      'pricing.p1.note': "Si no te da al menos un cambio que valga más de US$750, te devuelvo el dinero. Se descuenta completa de tus primeras horas.",
      'pricing.p1.d1': "Costo por tarea y en qué se va el gasto en modelos, a partir de tus logs o de la factura",
      'pricing.p1.d2': "Los 5 riesgos más graves, ordenados: fallos, acciones que nadie aprobó y dependencia del proveedor",
      'pricing.p1.d3': "3 mejoras rápidas con su ahorro mensual estimado, listas para implementar",
      'pricing.p1.d4': "Una presentación de 30 minutos con tu equipo",
      'pricing.p1.d5': "Basta con acceso de solo lectura, con NDA",
      'pricing.p2.step': "02 · MANOS A LA OBRA",
      'pricing.p2.flag': "SIN MÍNIMO · EMPIEZO EN 48 H",
      'pricing.p2.title': "Horas de trabajo",
      'pricing.p2.for': "Para arreglar lo que encontró la revisión, o cualquier otra cosa de tus agentes, sin un contrato grande.",
      'pricing.p2.price': "US$150",
      'pricing.p2.unit': "por hora",
      'pricing.p2.note': "Antes de cada trabajo te digo cuántas horas lleva y esa cifra es un tope: si tardo más, las horas extra corren por mi cuenta.",
      'pricing.p2.d1': "Evals en CI que bloquean regresiones en un agente · normalmente 2–3 días",
      'pricing.p2.d2': "Modelos más baratos y caché detrás de un control de calidad · normalmente 1 semana",
      'pricing.p2.d3': "Controles de políticas y registro de auditoría para las acciones que escriben en producción · 1–2 semanas",
      'pricing.p2.d4': "Paquete de traspaso: tests, registros de decisiones y runbook · 3–5 días",
      'pricing.p2.d5': "Entregado como pull requests en tu repositorio, con un resumen diario",
      'pricing.p3.step': "03 · CONTINUO",
      'pricing.p3.title': "Horas mensuales",
      'pricing.p3.for': "Para equipos que quieren un ingeniero de IA senior disponible sin contratar a alguien a tiempo completo.",
      'pricing.p3.price': "US$2.700",
      'pricing.p3.unit': "al mes",
      'pricing.p3.note': "US$135 la hora en vez de 150. Las horas sin usar pasan al mes siguiente.",
      'pricing.p3.d1': "Decisiones de arquitectura y contratos de API por escrito antes de escribir código",
      'pricing.p3.d2': "Revisión de los cambios en los agentes antes de que lleguen a producción",
      'pricing.p3.d3': "Un informe mensual de costo y fiabilidad de los agentes",
      'pricing.p3.d4': "Respuesta el mismo día hábil, en horario de EE. UU. o de Europa",
      'pricing.p3.d5': "Cancelas cualquier mes, sin preaviso",
      'pricing.x1.title': "Gratis con tus primeras 10 horas",
      'pricing.x1.desc': "Configuro a2dlc, mis controles de verificación de código abierto, en uno de tus repositorios, para que los cambios que escriben los agentes se revisen antes de fusionarse.",
      'pricing.x1.price': "GRATIS",
      'pricing.x2.title': "Taller de Claude Code · 1 día",
      'pricing.x2.desc': "Un día en remoto sobre tu propio repositorio, para hasta 12 ingenieros: hooks, skills, subagentes, MCP y los controles que impiden fusionar sin revisar el código que escriben los agentes.",
      'pricing.x2.price': "US$3.000",

      'process.p1.title': 'Diagnóstico Técnico',
      'process.p1.desc': "Una llamada gratuita de 30 minutos para mapear fallos, restricciones y criterios de éxito medibles.",
      'process.p2.title': 'Blueprint de ADRs y Contratos',
      'process.p2.desc': 'Decisiones arquitectónicas escritas, contratos API firmados y límites explícitos de riesgo y costo.',
      'process.p3.title': 'Entrega con Compuertas',
      'process.p3.desc': 'Implementación en sandbox, evaluaciones en CI/CD y transferencia limpia a tu equipo.',

      'track.ribbonLabel': 'SECTORES',
      'track.tag': 'BROCHURE 03 / RESULTADOS PARA CLIENTES',
      'track.title': 'Qué cambió<br /><span class="text-champagne">después de entregar.</span>',
      'track.subtitle':
        'Resultados de sistemas en producción que diseñé y lideré en aviación, IoT industrial y servicios de software. Nombres y referencias a pedido.',

      'cases.c1.title': 'Gasto en tokens 4 veces menor en una plataforma de agentes para aviación',
      'cases.c1.summary':
        'Una empresa de software de operaciones aéreas necesitaba agentes de IA confiables en un entorno regulado. Como Head of AI por contrato armé el área de ingeniería de IA, diseñé la plataforma de agentes y su evidencia para el EU AI Act, y bajé el gasto en tokens unas 4 veces sobre más de 100M de tokens al mes.',
      'cases.c1.m1': 'Reducción de gasto sobre +100M de tokens mensuales',
      'cases.c1.m2': 'Arquitectura de evidencia para cumplimiento EU AI Act',
      'cases.c1.m3': 'Plataforma multi-tenant de control de salidas en AWS',
      'cases.c1.m4': 'Módulos de monolito cubiertos con estrategia QA con IA',

      'cases.c2.title': 'Un asistente de planta que responde con datos en vivo',
      'cases.c2.summary':
        'Los equipos de planta necesitaban respuestas con datos de producción en vivo, no otro dashboard. Co-construí un asistente multi-agente en LangGraph sobre Kafka y Trino en vivo, con gráficos deterministas, evals en cada release y predicción de paradas con 75 % de confiabilidad.',

      'cases.c3.title': 'Una práctica de IA de 20 personas y la plataforma de ML que la sostenía',
      'cases.c3.summary':
        'Una empresa de servicios de software necesitaba una práctica de IA capaz de entregar varios proyectos de clientes a la vez. Lideré cerca de 20 personas en 6 proyectos simultáneos y diseñé la plataforma Kubeflow sobre la que entregaban, con servicios orientados a eventos, búsqueda vectorial y visión por computador en producción.',

      'cases.c4.title': 'Código abierto: protocolo de verificación y políticas ejecutables para agentes de IA',
      'cases.c4.summary':
        'a2dlc es un protocolo abierto y una máquina de estados que verifica cada paso de un agente de código antes de aceptar su trabajo. compiled-policies convierte reglas de negocio en contratos ejecutables que los agentes deben cumplir. Con los dos, un equipo interno puede cambiar sistemas hechos por agentes sin depender de un proveedor.',

      'cred.stackTag': 'HERRAMIENTAS CON LAS QUE TRABAJO',
      'cred.s1': 'IA Agéntica',
      'cred.s2': 'Guardrails',
      'cred.s3': 'Backend y Cloud',
      'cred.s4': 'Datos y ML',
      'cred.bgTag': 'TRAYECTORIA',
      'cred.t1':
        '<strong>Senior data scientist</strong> en Globant y Rappi: pronóstico de demanda, detección de fraude y servicios de ETA.',
      'cred.t2':
        '<strong>Docente universitario</strong> de IA, IoT e ingeniería de software (IUSH, ITM). Los talleres se enseñan, no se presentan.',
      'cred.t3':
        '<strong>Diez años en industria pesada</strong>: director de mantenimiento y líder eléctrico en plantas siderúrgicas (Ternium, Aceros Industriales). De ahí viene el hábito de pensar en modos de falla.',
      'cred.t4':
        '<strong>M.Sc. Automatización y Control Industrial</strong> (ITM, 2015) · Ing. Electromecánico · publicaciones sobre redes de Petri difusas y redes neuronales.',

      'contact.tag': 'BROCHURE 04 / AGENDA UNA LLAMADA',
      'contact.avail': 'ACEPTANDO CLIENTES NUEVOS · REMOTO, HORARIO EE. UU. Y UE',
      'contact.headline': '¿Necesitas un sistema de IA que<br />resista en <span class="text-accent">producción real?</span>',
      'contact.sub':
        'Cuéntame qué estás construyendo y dónde falla o cuesta demasiado. La primera llamada de 30 minutos no tiene costo.',
      'contact.copyEmail': 'Copiar Correo',
      'contact.l1': 'MODALIDAD',
      'contact.v1': 'Contratista B2B Independiente · Fuera de España',
      'contact.l5': 'TARIFA',
      'contact.v5': 'Desde 150 US$/hora · facturado como contratista independiente',
      'contact.l2': 'UBICACIÓN Y HUSO',
      'contact.v2': 'Madrid, España (CET) · Remoto con solape UE y EE. UU.',
      'contact.l3': 'IDIOMAS',
      'contact.v3': 'Español (Nativo) · Inglés (Fluido)',
      'contact.l4': 'PERFILES Y DOSSIER',
      'contact.cvLink': 'CV Completo (PDF) ↗',
      'footer.note': 'Brochure de Servicios Personales · Madrid, España',
      toastCopied: 'Correo copiado: aldemarhernandezg@gmail.com'
    }
  };

  let currentLang = 'en';

  const applyLanguage = (lang) => {
    const dict = translations[lang] || translations.en;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-lang-opt]').forEach((opt) => {
      opt.classList.toggle('is-active', opt.getAttribute('data-lang-opt') === lang);
    });

    try {
      localStorage.setItem('aldemar_portfolio_lang', lang);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  };

  // Initialize language from saved preference
  try {
    const saved = localStorage.getItem('aldemar_portfolio_lang');
    if (saved === 'es' || saved === 'en') {
      currentLang = saved;
    }
  } catch (_) {}
  applyLanguage(currentLang);

  // Language switcher click handler
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'es' : 'en');
    });
  }

  // Live Madrid (CET/CEST) clock
  const clockEl = document.getElementById('madridClock');
  const updateMadridClock = () => {
    if (!clockEl) return;
    try {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Madrid',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      clockEl.textContent = fmt.format(now);
    } catch (_) {
      clockEl.textContent = 'CET';
    }
  };
  updateMadridClock();
  setInterval(updateMadridClock, 30000);

  // Subtle depth parallax between back & front hero monumental typography
  const backWord = document.getElementById('parallaxBack');
  const frontWord = document.getElementById('parallaxFront');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && backWord && frontWord) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, 700);
          if (window.innerWidth > 860) {
            backWord.style.transform = `translateX(-50%) translateY(${y * 0.16}px)`;
            frontWord.style.transform = `translateX(-50%) translateY(${y * -0.07}px)`;
          } else {
            backWord.style.transform = 'translateX(-50%)';
            frontWord.style.transform = 'none';
          }
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  // Scroll-reveal choreography
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Copy email with toast feedback
  const copyBtn = document.getElementById('copyEmailBtn');
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-shown');
    }, 2600);
  };

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || 'aldemarhernandezg@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch (_) {
        const tmp = document.createElement('textarea');
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        document.body.removeChild(tmp);
      }
      showToast(translations[currentLang].toastCopied);
    });
  }


  // Dynamic footer year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
