/* ==========================================================================
   ALDEMAR HERNÁNDEZ — BILINGUAL BROCHURE INTERACTIONS (EN / ES)
   ========================================================================== */

(() => {
  'use strict';

  const translations = {
    en: {
      ticker:
        'AGENTIC LLM SYSTEMS  •  GUARDRAILS & EU AI ACT  •  TOKEN COST ENGINEERING  •  MULTI-TENANT CLOUD  •  B2B INDEPENDENT ADVISORY',
      'nav.status': 'Madrid · B2B Remote',
      'nav.approach': 'Approach',
      'nav.services': 'Services',
      'nav.work': 'Track Record',
      'nav.contact': 'Contact',

      'hero.wordBack': 'AGENTIC',
      'hero.wordFront': 'ARCHITECT',
      'hero.bio':
        'AI Engineering Lead &amp; Architect.<br />Production agentic systems, guardrails &amp; token cost engineering.',
      'hero.ctaPrimary': 'Book a Call',
      'hero.ctaSecondary': 'Explore Services',

      'clarity.tag': 'BROCHURE 01 / FAILURE-MODE ENGINEERING',
      'clarity.headline': 'MAKE AI SAFE<br />FOR PRODUCTION.',
      'clarity.subhead':
        'Ten years of accountability for industrial equipment that fails expensively is why I design for failure modes first — translating directly into deterministic guardrails for non-deterministic LLM systems.',
      'clarity.cta': 'START AN ENGAGEMENT',
      'clarity.print': 'SAVE BROCHURE PDF',
      'clarity.bottomTicker':
        'CONTRACT-FIRST ARCHITECTURE  •  DETERMINISTIC GUARDRAILS  •  MEASURABLE TOKEN ECONOMICS  •  PRODUCTION OWNERSHIP',

      'pillars.p1.kicker': '01 / AGENT GOVERNANCE',
      'pillars.p1.title': 'GATED EXECUTION',
      'pillars.p1.desc':
        'Schema-validated plans, pre-execution checks, and an explicit warrant recorded for every automated action before touching production.',
      'pillars.p2.kicker': '02 / COMPLIANCE & EVIDENCE',
      'pillars.p2.title': 'EU AI ACT READY',
      'pillars.p2.desc':
        'Five-layer compliance-evidence architectures for regulated operations, enforcing deterministic acceptance criteria over probabilistic models.',
      'pillars.p3.kicker': '03 / CONTRACT-FIRST DELIVERY',
      'pillars.p3.title': 'SPEC-DRIVEN',
      'pillars.p3.desc':
        'Architecture Decision Records, signed API contracts, characterization tests, and automated agent evaluations embedded inside CI/CD.',
      'pillars.p4.kicker': '04 / TOKEN ECONOMICS',
      'pillars.p4.title': 'COST CONTROL',
      'pillars.p4.desc':
        'Model-stack restructuring, caching, and Gated Downshift execution — cutting recurring token bills ~4× while preserving task reliability.',

      'services.tag': 'BROCHURE 02 / INDEPENDENT B2B SERVICES',
      'services.title': 'How I work with<br /><span class="text-champagne">engineering leaders.</span>',
      'services.subtitle':
        'I engage directly as an independent B2B specialist (persona natural) — no agency layers, no junior handoffs. Every engagement ships signed architecture artifacts, measurable evaluation gates, and production-grade code your team owns.',
      'services.inquire': 'Inquire ↗',

      'services.s1.badge': 'ARCHITECTURE & BUILD',
      'services.s1.title': 'Production Agentic LLM Systems',
      'services.s1.desc':
        'Design and hands-on engineering of multi-agent workflows, multi-tenant RAG, MCP/A2A tool ecosystems, and event-driven Python/FastAPI backends on AWS or GCP.',
      'services.s1.b1': 'Multi-agent orchestration (Anthropic API, LangGraph, MCP, A2A)',
      'services.s1.b2': 'Multi-tenant isolation, Kafka/Trino data grounding & vector search',
      'services.s1.b3': 'Sandboxed validation and automated evaluations in CI/CD',
      'services.s1.format': 'Sprint or Lead Build · 4–12 weeks',

      'services.s2.badge': 'GOVERNANCE & SAFETY',
      'services.s2.title': 'AI Guardrails & EU AI Act Architecture',
      'services.s2.desc':
        'Harden probabilistic LLM agents for regulated industries with deterministic policy gates, PII redaction, auditable action warrants, and compliance-evidence mapping.',
      'services.s2.b1': 'Schema-validated execution plans & pre-execution policy gates (OPA)',
      'services.s2.b2': 'Cross-vendor gateway control planes (Portkey, APISIX, OpenBao)',
      'services.s2.b3': '5-layer compliance-evidence architecture mapped to EU AI Act',
      'services.s2.format': 'Audit & Hardening · 3–6 weeks',

      'services.s3.badge': 'UNIT ECONOMICS',
      'services.s3.title': 'LLM Token Economics & Cost Engineering',
      'services.s3.desc':
        'Turn runaway monthly inference bills into predictable unit economics without degrading accuracy, using model-stack restructuring, caching, and Gated Downshift.',
      'services.s3.b1': 'Workload telemetry & cost attribution across 100M+ token/mo stacks',
      'services.s3.b2': 'Gated Downshift: frontier models plan, contract-gated small models execute',
      'services.s3.b3': 'Regression-proof evaluation benchmarks verifying task success rate',
      'services.s3.format': 'Optimization Sprint · 2–4 weeks',

      'services.s4.badge': 'EXECUTIVE ADVISORY',
      'services.s4.title': 'Fractional Head of AI & Spec-Driven Delivery',
      'services.s4.desc':
        'Build your AI engineering function from zero or elevate an existing team with ADRs, contract-first delivery pipelines, LLMOps standards, and AI-augmented legacy QA.',
      'services.s4.b1': 'Architecture ownership & executive technical sparring for CTOs / VPs',
      'services.s4.b2': 'Spec → signed API contract → parallel backend/frontend workflows',
      'services.s4.b3': 'AI-augmented characterization tests pinning legacy monolith behaviour',
      'services.s4.format': 'Monthly B2B Retainer · Part-Time',

      'process.p1.title': 'Technical Diagnostic',
      'process.p1.desc': '30-minute call to map failure modes, constraints, and measurable success criteria.',
      'process.p2.title': 'ADR & Contract Blueprint',
      'process.p2.desc': 'Written architecture decisions, signed API contracts, and explicit risk/cost boundaries.',
      'process.p3.title': 'Gated Production Delivery',
      'process.p3.desc': 'Sandboxed builds, automated evals in CI/CD, and clean handover to your engineers.',

      'track.ribbonLabel': 'SELECTED EXPERIENCE ACROSS',
      'track.tag': 'BROCHURE 03 / PROVEN PRODUCTION IMPACT',
      'track.title': 'Systems shipped in<br /><span class="text-champagne">regulated &amp; high-scale domains.</span>',
      'track.subtitle':
        'Every claim below comes directly from production systems built and owned across aviation, industrial IoT, enterprise SaaS, fintech, and logistics.',

      'cases.c1.title': 'Head of AI — Enterprise Agent Platform, Aviation Governance & 4× Cost Reduction',
      'cases.c1.summary':
        'Built the AI engineering function from scratch and owned platform architecture across the enterprise portfolio in a regulated airline-operations setting.',
      'cases.c1.m1': 'Token spend reduction across 100M+ monthly tokens',
      'cases.c1.m2': 'EU AI Act compliance-evidence architecture',
      'cases.c1.m3': 'Multi-tenant AWS departure control platform',
      'cases.c1.m4': 'Legacy monolith modules covered by AI QA strategy',

      'cases.c2.title': 'Senior ML Engineer — Live Industrial Plant Multi-Agent Assistant',
      'cases.c2.summary':
        'Co-built a LangGraph multi-agent assistant answering factory-floor questions over live Kafka (Avro/Schema Registry) & Trino streams, plus deterministic charting, LLMOps release evals, 75%-reliability downtime forecasting (XGBoost/LSTM), and multi-tenant AWS Bedrock RAG.',

      'cases.c3.title': 'Chief Data Scientist — 20-Person AI Practice & Kubeflow Platform',
      'cases.c3.summary':
        "Led nearly 20 people across 6 concurrent projects at peak. Architected the organization's Kubeflow Pipelines platform on Kubernetes, shipped FastAPI + Dapr event-driven recommendation services, Milvus vector search, facial biometric verification, and C++/Python neural character animation.",

      'cases.c4.title': 'Gated Downshift — Cost-Safe Agent Execution Reference',
      'cases.c4.summary':
        'Published open-source methodology and reference implementation where expensive reasoning models produce structured plans that must clear a deterministic contract gate before cheaper models execute them.',

      'cred.stackTag': 'DAILY PRODUCTION STACK',
      'cred.s1': 'Agentic AI',
      'cred.s2': 'Guardrails',
      'cred.s3': 'Backend & Cloud',
      'cred.s4': 'Data & ML',
      'cred.bgTag': 'INDUSTRIAL & ACADEMIC FOUNDATION',
      'cred.t1':
        '<strong>Senior Data Scientist</strong> — Globant (real-estate &amp; healthcare AI) &amp; Rappi (FastAPI ETA, demand forecasting, fraud detection).',
      'cred.t2':
        '<strong>University Lecturer</strong> — IUSH, ITM &amp; Politécnico Jaime Isaza Cadavid (AI, IoT &amp; software engineering).',
      'cred.t3':
        '<strong>Industrial Reliability Leadership</strong> — Maintenance Director (Aceros Industriales), Electrical GMB Leader (Ternium), Mechanical Coordinator (MYM).',
      'cred.t4':
        '<strong>M.Sc. Automation &amp; Industrial Control</strong> (ITM, 2015) · B.Eng. Electromechanical Engineering (2010) · Published papers on Adaptive Fuzzy Petri Nets &amp; Neural Networks.',

      'contact.tag': 'BROCHURE 04 / DIRECT B2B CONTACT',
      'contact.avail': 'OPEN FOR Q1/Q2 B2B ENGAGEMENTS',
      'contact.headline': 'Need an AI system that<br />actually holds up in <span class="text-accent">production?</span>',
      'contact.sub':
        'Reach out directly — no intermediaries. Tell me what you are shipping, where it is failing or costing too much, and we will map a concrete architectural path.',
      'contact.copyEmail': 'Copy Email',
      'contact.l1': 'CONTRACTING MODE',
      'contact.v1': 'Independent B2B Contractor (Persona Natural) · Outside Spain',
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
        'SISTEMAS AGÉNTICOS LLM  •  GUARDRAILS Y EU AI ACT  •  INGENIERÍA DE COSTOS  •  CLOUD MULTI-TENANT  •  CONSULTORÍA B2B INDEPENDIENTE',
      'nav.status': 'Madrid · Remoto B2B',
      'nav.approach': 'Enfoque',
      'nav.services': 'Servicios',
      'nav.work': 'Trayectoria',
      'nav.contact': 'Contacto',

      'hero.wordBack': 'AGÉNTICO',
      'hero.wordFront': 'ARQUITECTO',
      'hero.bio':
        'AI Engineering Lead &amp; Architect.<br />Sistemas agénticos en producción, guardrails e ingeniería de costos.',
      'hero.ctaPrimary': 'Agendar Llamada',
      'hero.ctaSecondary': 'Ver Servicios',

      'clarity.tag': 'BROCHURE 01 / INGENIERÍA ORIENTADA A MODOS DE FALLO',
      'clarity.headline': 'IA SEGURA PARA<br />PRODUCCIÓN REAL.',
      'clarity.subhead':
        'Diez años respondiendo por equipos industriales donde fallar sale caro explican por qué diseño primero contra modos de fallo — llevándolo directamente a guardrails deterministas sobre modelos LLM no deterministas.',
      'clarity.cta': 'SOLICITAR PROPUESTA',
      'clarity.print': 'GUARDAR BROCHURE PDF',
      'clarity.bottomTicker':
        'ARQUITECTURA CONTRACT-FIRST  •  GUARDRAILS DETERMINISTAS  •  ECONOMÍA DE TOKENS MEDIBLE  •  PROPIEDAD EN PRODUCCIÓN',

      'pillars.p1.kicker': '01 / GOBERNANZA AGÉNTICA',
      'pillars.p1.title': 'EJECUCIÓN CON COMPUERTAS',
      'pillars.p1.desc':
        'Planes validados por esquema, controles previos a ejecución y evidencia explícita registrada por cada acción automatizada antes de tocar producción.',
      'pillars.p2.kicker': '02 / CUMPLIMIENTO Y EVIDENCIA',
      'pillars.p2.title': 'LISTO PARA EU AI ACT',
      'pillars.p2.desc':
        'Arquitectura de evidencia en cinco capas para operaciones reguladas, imponiendo criterios de aceptación deterministas sobre modelos probabilísticos.',
      'pillars.p3.kicker': '03 / ENTREGA CONTRACT-FIRST',
      'pillars.p3.title': 'ORIENTADO A ESPECIFICACIÓN',
      'pillars.p3.desc':
        'Registros de decisiones de arquitectura (ADRs), contratos API firmados, pruebas de caracterización y evaluaciones automatizadas dentro del CI/CD.',
      'pillars.p4.kicker': '04 / ECONOMÍA DE TOKENS',
      'pillars.p4.title': 'CONTROL DE COSTOS',
      'pillars.p4.desc':
        'Reestructuración del stack de modelos, caché y patrón Gated Downshift — reduciendo ~4× el gasto mensual manteniendo la confiabilidad.',

      'services.tag': 'BROCHURE 02 / SERVICIOS B2B COMO PERSONA NATURAL',
      'services.title': 'Cómo trabajo con<br /><span class="text-champagne">líderes de ingeniería.</span>',
      'services.subtitle':
        'Trabajo de forma directa como especialista B2B independiente (persona natural) — sin capas de agencia ni delegaciones junior. Cada proyecto entrega ADRs firmados, compuertas de evaluación medibles y código listo para producción que tu equipo domina.',
      'services.inquire': 'Consultar ↗',

      'services.s1.badge': 'ARQUITECTURA Y CONSTRUCCIÓN',
      'services.s1.title': 'Sistemas Agénticos LLM en Producción',
      'services.s1.desc':
        'Diseño e implementación directa de plataformas multi-agente, RAG multi-tenant, ecosistemas MCP/A2A y backends Python/FastAPI orientados a eventos sobre AWS o GCP.',
      'services.s1.b1': 'Orquestación multi-agente (Anthropic API, LangGraph, MCP, A2A)',
      'services.s1.b2': 'Aislamiento multi-tenant, datos en vivo con Kafka/Trino y búsqueda vectorial',
      'services.s1.b3': 'Validación en sandbox y evaluaciones automatizadas en el pipeline CI/CD',
      'services.s1.format': 'Sprint o Liderazgo de Build · 4–12 semanas',

      'services.s2.badge': 'GOBERNANZA Y SEGURIDAD',
      'services.s2.title': 'Guardrails de IA y Arquitectura EU AI Act',
      'services.s2.desc':
        'Blindaje de agentes probabilísticos para industrias reguladas mediante compuertas de política deterministas, anonimización PII, trazabilidad auditable y mapeo EU AI Act.',
      'services.s2.b1': 'Planes validados por esquema y compuertas previas a ejecución (OPA)',
      'services.s2.b2': 'Planos de control multi-proveedor (Portkey, APISIX, OpenBao)',
      'services.s2.b3': 'Arquitectura de evidencia en 5 capas alineada con EU AI Act',
      'services.s2.format': 'Auditoría y Blindaje · 3–6 semanas',

      'services.s3.badge': 'ECONOMÍA UNITARIA',
      'services.s3.title': 'Ingeniería de Costos y Economía de Tokens LLM',
      'services.s3.desc':
        'Convierte facturas crecientes de inferencia en costos unitarios predecibles sin sacrificar precisión, aplicando re-arquitectura de modelos, caché y Gated Downshift.',
      'services.s3.b1': 'Telemetría y atribución de costos en cargas de +100M tokens/mes',
      'services.s3.b2': 'Gated Downshift: modelos frontera planifican; modelos livianos ejecutan bajo contrato',
      'services.s3.b3': 'Benchmarks anti-regresión que verifican la tasa real de éxito',
      'services.s3.format': 'Sprint de Optimización · 2–4 semanas',

      'services.s4.badge': 'ADVISORY EJECUTIVO',
      'services.s4.title': 'Head of AI Fraccional y Entrega Spec-Driven',
      'services.s4.desc':
        'Construye tu área de ingeniería de IA desde cero o eleva un equipo existente con ADRs, pipelines contract-first, estándares LLMOps y QA aumentada con IA para monolitos.',
      'services.s4.b1': 'Propiedad arquitectónica y sparring técnico ejecutivo para CTOs / VPs',
      'services.s4.b2': 'Especificación → contrato API firmado → backend y frontend en paralelo',
      'services.s4.b3': 'Tests de caracterización generados con IA antes de refactorizar sistemas legados',
      'services.s4.format': 'Retainer Mensual B2B · Dedicación Parcial',

      'process.p1.title': 'Diagnóstico Técnico',
      'process.p1.desc': 'Llamada de 30 minutos para mapear modos de fallo, restricciones y criterios de éxito.',
      'process.p2.title': 'Blueprint de ADRs y Contratos',
      'process.p2.desc': 'Decisiones arquitectónicas escritas, contratos API firmados y límites explícitos de riesgo y costo.',
      'process.p3.title': 'Entrega con Compuertas',
      'process.p3.desc': 'Implementación en sandbox, evaluaciones en CI/CD y transferencia limpia a tu equipo.',

      'track.ribbonLabel': 'TRAYECTORIA DESTACADA EN',
      'track.tag': 'BROCHURE 03 / IMPACTO COMPROBADO EN PRODUCCIÓN',
      'track.title': 'Sistemas desplegados en<br /><span class="text-champagne">dominios regulados y de alta escala.</span>',
      'track.subtitle':
        'Cada resultado proviene de sistemas reales construidos y operados en aviación, IoT industrial, SaaS empresarial, fintech y logística.',

      'cases.c1.title': 'Head of AI — Plataforma Agéntica, Gobernanza en Aviación y Ahorro 4×',
      'cases.c1.summary':
        'Construí la función de ingeniería de IA desde cero y lideré la arquitectura de plataformas en todo el portafolio corporativo dentro de un entorno regulado de operaciones aéreas.',
      'cases.c1.m1': 'Reducción de gasto sobre +100M de tokens mensuales',
      'cases.c1.m2': 'Arquitectura de evidencia para cumplimiento EU AI Act',
      'cases.c1.m3': 'Plataforma multi-tenant de control de salidas en AWS',
      'cases.c1.m4': 'Módulos de monolito cubiertos con estrategia QA con IA',

      'cases.c2.title': 'Senior ML Engineer — Asistente Multi-Agente para Planta Industrial en Vivo',
      'cases.c2.summary':
        'Co-construí un asistente multi-agente en LangGraph sobre Kafka (Avro/Schema Registry) y Trino para responder preguntas de planta en tiempo real, generación determinista de gráficos, LLMOps con evals en release, predicción de fallos IoT (75% confiabilidad) y RAG multi-tenant en AWS Bedrock.',

      'cases.c3.title': 'Chief Data Scientist — Práctica de IA de 20 Personas y Plataforma Kubeflow',
      'cases.c3.summary':
        'Lideré cerca de 20 personas en 6 proyectos simultáneos. Diseñé la plataforma corporativa de Kubeflow Pipelines sobre Kubernetes, microservicios FastAPI + Dapr orientados a eventos, búsqueda vectorial con Milvus, verificación biométrica facial y redes neuronales en C++/Python.',

      'cases.c4.title': 'Gated Downshift — Referencia Open Source de Ejecución Segura en Costos',
      'cases.c4.summary':
        'Metodología e implementación de referencia publicada en código abierto: modelos de razonamiento costosos generan planes que deben superar una compuerta de contrato determinista antes de ser ejecutados por modelos económicos.',

      'cred.stackTag': 'STACK DIARIO EN PRODUCCIÓN',
      'cred.s1': 'IA Agéntica',
      'cred.s2': 'Guardrails',
      'cred.s3': 'Backend y Cloud',
      'cred.s4': 'Datos y ML',
      'cred.bgTag': 'BASE INDUSTRIAL Y ACADÉMICA',
      'cred.t1':
        '<strong>Senior Data Scientist</strong> — Globant (IA en real estate y salud) y Rappi (microservicios FastAPI de ETA, pronóstico de demanda y detección de fraude).',
      'cred.t2':
        '<strong>Docente Universitario</strong> — IUSH, ITM y Politécnico Jaime Isaza Cadavid (inteligencia artificial, IoT y programación).',
      'cred.t3':
        '<strong>Liderazgo en Confiabilidad Industrial</strong> — Director de Mantenimiento (Aceros Industriales), Líder Eléctrico GMB (Ternium), Coordinador Mecánico (MYM).',
      'cred.t4':
        '<strong>M.Sc. Automatización y Control Industrial</strong> (ITM, 2015) · Ing. Electromecánico (2010) · Publicaciones en Redes de Petri Difusas Adaptativas y Redes Neuronales.',

      'contact.tag': 'BROCHURE 04 / CONTACTO B2B DIRECTO',
      'contact.avail': 'DISPONIBLE PARA PROYECTOS B2B Q1/Q2',
      'contact.headline': '¿Necesitas un sistema de IA que<br />resista en <span class="text-accent">producción real?</span>',
      'contact.sub':
        'Escríbeme directamente, sin intermediarios. Cuéntame qué estás construyendo, dónde falla o dónde se disparan los costos, y trazamos una hoja de ruta arquitectónica concreta.',
      'contact.copyEmail': 'Copiar Correo',
      'contact.l1': 'MODALIDAD',
      'contact.v1': 'Contratista B2B Independiente (Persona Natural) · Fuera de España',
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
