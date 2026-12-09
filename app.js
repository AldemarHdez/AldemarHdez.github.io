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
      'clarity.print': 'SAVE BROCHURE PDF',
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

      'services.tag': 'BROCHURE 02 / SERVICES &amp; PRICES',
      'services.title': 'What you can<br /><span class="text-champagne">hire me for.</span>',
      'services.subtitle':
        'I engage directly as an independent B2B specialist — no agency layers, no junior handoffs. Every engagement ships signed architecture artifacts, measurable evaluation gates, and production-grade code your team owns. The IP is yours from day one, your engineers learn to evolve the system, and every engagement includes a written exit plan.',
      'services.inquire': 'Inquire ↗',

      'services.s1.badge': 'ARCHITECTURE & BUILD',
      'services.s1.title': 'Build an agent your team can run',
      'services.s1.desc':
        'For product teams that need an AI agent in production, not a demo. I design it, build it with your engineers and leave it running with evals and cost limits in place.',
      'services.s1.b1': 'Multi-agent workflows wired to your data, tools and APIs',
      'services.s1.b2': 'Evals in CI, so a model or prompt change can\'t silently break it',
      'services.s1.b3': 'Your engineers pair with me and own the code from the first commit',
      'services.s1.format': 'Sprint or lead build · 4–12 weeks · US$150/hour or fixed price',

      'services.s2.badge': 'GOVERNANCE & SAFETY',
      'services.s2.title': 'Stop agents from doing what nobody approved',
      'services.s2.desc':
        'For regulated teams whose agents write to production systems. Every action gets a validated plan, a check before it runs and a record an auditor can read.',
      'services.s2.b1': 'Policy checks before each action, with personal data kept out of prompts and logs',
      'services.s2.b2': 'An audit trail of who or what approved every agent action',
      'services.s2.b3': 'Evidence mapped to EU AI Act obligations, ready for review',
      'services.s2.format': 'Audit &amp; hardening · 3–6 weeks · fixed price',

      'services.s3.badge': 'UNIT ECONOMICS',
      'services.s3.title': 'Cut what your agents cost to run',
      'services.s3.desc':
        'For teams whose model bill grows faster than usage. I measure where the tokens go, then move work to cheaper models wherever quality holds.',
      'services.s3.b1': 'Cost per task and per customer, not just a monthly total',
      'services.s3.b2': 'Expensive models plan, cheaper models execute behind a quality gate',
      'services.s3.b3': 'A before-and-after benchmark on your own tasks, so savings don\'t cost accuracy',
      'services.s3.format': 'Optimization sprint · 2–4 weeks · fixed price',

      'services.s4.badge': 'EXECUTIVE ADVISORY',
      'services.s4.title': 'A part-time Head of AI',
      'services.s4.desc':
        'For companies that need AI engineering leadership before a full-time hire makes sense. I set the architecture and the delivery standards, working with your CTO.',
      'services.s4.b1': 'Architecture decisions written down, so the team knows why',
      'services.s4.b2': 'Specs and API contracts agreed before anyone writes code',
      'services.s4.b3': 'Tests that pin down legacy behaviour before agents touch old code',
      'services.s4.format': 'Monthly retainer · part-time',

      'services.s5.badge': 'TEAM TRAINING',
      'services.s5.title': 'Claude Code Workshop for Engineering Teams',
      'services.s5.desc': 'A hands-on day on your own repository: your engineers leave with a working harness (hooks, skills, subagents, MCP servers) and verification gates that stop agent-written code from merging unchecked. Taught by a former university lecturer who ran this setup in production as Head of AI.',
      'services.s5.b1': 'Harness setup on your repo: CLAUDE.md, hooks, skills, subagents, MCP',
      'services.s5.b2': 'Verification first: tests, deterministic gates and review of agent-written diffs',
      'services.s5.b3': 'Token cost control: model tiers, caching and context discipline',
      'services.s5.format': '1 day remote · up to 12 engineers · from €2,500',

      'services.s6.badge': 'OWNERSHIP &amp; HANDOVER',
      'services.s6.title': 'Take Back the Agents a Vendor Built for You',
      'services.s6.desc':
        'If a vendor\'s forward-deployed engineers built your AI agents, I audit what they left, cut what it costs to run and hand it to your own engineers with tests, decision records and a rehearsed exit plan. Context: <a href="https://www.gartner.com/en/newsroom/press-releases/2026-09-29-gartner-predicts-70-percent-of-enterprises-will-abandon-agentic-ai-built-by-vendor-forward-deployed-engineering-by-2028" target="_blank" rel="noopener">"Gartner Predicts 70% of Enterprises Will Abandon Agentic AI Built by Vendor Forward-Deployed Engineering by 2028"</a> (Gartner, Inc. press release, September 29, 2026).',
      'services.s6.b1': 'Audit of the vendor build: architecture, data flows, model spend and failure modes',
      'services.s6.b2': 'Lower running cost with model tiers, caching and deterministic gates',
      'services.s6.b3': 'Handover with tests, decision records and pairing until your team ships changes on its own',
      'services.s6.format': 'Takeover Audit · fixed price after a 30-minute call',

      'process.p1.title': 'Technical Diagnostic',
      'process.p1.desc': '30-minute call to map failure modes, constraints, and measurable success criteria.',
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
      'clarity.print': 'GUARDAR BROCHURE PDF',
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

      'services.tag': 'BROCHURE 02 / SERVICIOS Y PRECIOS',
      'services.title': 'Para qué<br /><span class="text-champagne">puedes contratarme.</span>',
      'services.subtitle':
        'Trabajo de forma directa como especialista B2B independiente — sin capas de agencia ni delegaciones junior. Cada proyecto entrega ADRs firmados, compuertas de evaluación medibles y código listo para producción que tu equipo domina. La propiedad intelectual es tuya desde el primer día, tu equipo aprende a evolucionar el sistema y cada proyecto incluye un plan de salida por escrito.',
      'services.inquire': 'Consultar ↗',

      'services.s1.badge': 'ARQUITECTURA Y CONSTRUCCIÓN',
      'services.s1.title': 'Un agente que tu equipo pueda operar',
      'services.s1.desc':
        'Para equipos de producto que necesitan un agente de IA en producción, no una demo. Lo diseño, lo construyo con tus ingenieros y lo dejo funcionando con evals y límites de costo.',
      'services.s1.b1': 'Flujos multi-agente conectados a tus datos, herramientas y APIs',
      'services.s1.b2': 'Evals en CI, para que un cambio de modelo o de prompt no lo rompa sin aviso',
      'services.s1.b3': 'Tus ingenieros trabajan conmigo y son dueños del código desde el primer commit',
      'services.s1.format': 'Sprint o liderazgo de build · 4–12 semanas · 150 US$/hora o precio fijo',

      'services.s2.badge': 'GOBERNANZA Y SEGURIDAD',
      'services.s2.title': 'Que los agentes no hagan lo que nadie aprobó',
      'services.s2.desc':
        'Para equipos regulados cuyos agentes escriben en sistemas de producción. Cada acción lleva un plan validado, un chequeo antes de ejecutarse y un registro que un auditor puede leer.',
      'services.s2.b1': 'Chequeos de política antes de cada acción, sin datos personales en prompts ni logs',
      'services.s2.b2': 'Un registro de quién o qué aprobó cada acción del agente',
      'services.s2.b3': 'Evidencia mapeada a las obligaciones del EU AI Act, lista para revisión',
      'services.s2.format': 'Auditoría y blindaje · 3–6 semanas · precio fijo',

      'services.s3.badge': 'ECONOMÍA UNITARIA',
      'services.s3.title': 'Baja lo que cuesta operar tus agentes',
      'services.s3.desc':
        'Para equipos cuya factura de modelos crece más rápido que el uso. Mido a dónde van los tokens y paso trabajo a modelos más baratos donde la calidad se mantiene.',
      'services.s3.b1': 'Costo por tarea y por cliente, no solo un total mensual',
      'services.s3.b2': 'Los modelos caros planifican y los baratos ejecutan detrás de un control de calidad',
      'services.s3.b3': 'Un benchmark de antes y después con tus propias tareas, para que el ahorro no cueste precisión',
      'services.s3.format': 'Sprint de optimización · 2–4 semanas · precio fijo',

      'services.s4.badge': 'ADVISORY EJECUTIVO',
      'services.s4.title': 'Un Head of AI a tiempo parcial',
      'services.s4.desc':
        'Para empresas que necesitan liderazgo de ingeniería de IA antes de que tenga sentido una contratación a tiempo completo. Defino la arquitectura y los estándares de entrega junto a tu CTO.',
      'services.s4.b1': 'Decisiones de arquitectura por escrito, para que el equipo sepa el porqué',
      'services.s4.b2': 'Specs y contratos de API acordados antes de escribir código',
      'services.s4.b3': 'Tests que fijan el comportamiento legado antes de que los agentes toquen código viejo',
      'services.s4.format': 'Retainer mensual · dedicación parcial',

      'services.s5.badge': 'FORMACIÓN PARA EQUIPOS',
      'services.s5.title': 'Taller de Claude Code para Equipos de Ingeniería',
      'services.s5.desc': 'Un día práctico sobre tu propio repositorio: tus ingenieros salen con un harness funcionando (hooks, skills, subagentes, servidores MCP) y compuertas de verificación que impiden fusionar código de agentes sin revisar. Lo imparte un exprofesor universitario que operó este montaje en producción como Head of AI.',
      'services.s5.b1': 'Harness en tu repo: CLAUDE.md, hooks, skills, subagentes, MCP',
      'services.s5.b2': 'Verificación primero: tests, compuertas deterministas y revisión de diffs de agentes',
      'services.s5.b3': 'Control de coste de tokens: niveles de modelo, caché y disciplina de contexto',
      'services.s5.format': '1 día en remoto · hasta 12 ingenieros · desde 2.500 €',

      'services.s6.badge': 'PROPIEDAD Y TRASPASO',
      'services.s6.title': 'Recupera los agentes que te construyó un proveedor',
      'services.s6.desc':
        'Si los ingenieros desplegados (FDE) de un proveedor construyeron tus agentes de IA, audito lo que dejaron, bajo lo que cuesta mantenerlos y se los traspaso a tu equipo con tests, registros de decisiones y un plan de salida ensayado. Contexto: <a href="https://www.gartner.com/en/newsroom/press-releases/2026-09-29-gartner-predicts-70-percent-of-enterprises-will-abandon-agentic-ai-built-by-vendor-forward-deployed-engineering-by-2028" target="_blank" rel="noopener">"Gartner Predicts 70% of Enterprises Will Abandon Agentic AI Built by Vendor Forward-Deployed Engineering by 2028"</a> (comunicado de Gartner, Inc., 29 de septiembre de 2026).',
      'services.s6.b1': 'Auditoría de lo construido: arquitectura, flujos de datos, gasto en modelos y modos de fallo',
      'services.s6.b2': 'Menor costo de operación con niveles de modelo, caché y compuertas deterministas',
      'services.s6.b3': 'Traspaso con tests, registros de decisiones y trabajo en pareja hasta que tu equipo haga cambios por su cuenta',
      'services.s6.format': 'Auditoría de traspaso · precio fijo tras una llamada de 30 minutos',

      'process.p1.title': 'Diagnóstico Técnico',
      'process.p1.desc': 'Llamada de 30 minutos para mapear modos de fallo, restricciones y criterios de éxito.',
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

  // Print / Save Brochure PDF trigger
  const printBtn = document.getElementById('printBrochureBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      // Ensure all reveal elements are visible before printing
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
      window.print();
    });
  }

  // Dynamic footer year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
