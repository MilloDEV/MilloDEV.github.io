// =========================================================
// IDIOMA (ES / EN)
// Traduce los textos de la página al inglés y los devuelve
// al español. Recuerda la elección del visitante.
// Para cambiar una traducción, edita el diccionario EN.
// =========================================================

(function () {

    const EN = {
        "Ingeniero en Sistemas": "Systems Engineer",
        "Sobre mí": "About me",
        "Experiencia": "Experience",
        "Proyectos": "Projects",
        "Educación": "Education",
        "Habilidades": "Skills",
        "Intereses": "Interests",
        "Competencias": "Soft skills",
        "Certificaciones": "Certifications",
        "Portafolio": "Portfolio",
        "Puesto": "Role",
        "Proceso": "Process",
        "Tecnologías": "Technologies",
        "Aprendizajes": "Takeaways",
        "Funciones": "Responsibilities",
        "Volver al portafolio": "Back to portfolio",
        "Ver experiencia": "View experience",
        "Ver certificado": "View certificate",
        "Ingeniero en Sistemas Computacionales": "Computer Systems Engineer",
        "Ingeniero en Sistemas Computacionales con experiencia en desarrollo de software, bases de datos y análisis de información. He trabajado en desarrollo web full stack, integración de API y reportería, y cuento con casi dos años de experiencia en coordinación operativa, control de inventarios y elaboración de reportes con Excel y Power BI. Esa combinación me permite entender tanto la parte técnica como el negocio detrás de cada solución. Destaco por el aprendizaje autónomo, la adaptabilidad y la resolución de problemas.": "Computer Systems Engineer with experience in software development, databases, and data analysis. I have worked on full-stack web development, API integration, and reporting, and I bring nearly two years of experience in operations coordination, inventory control, and reporting with Excel and Power BI. That combination helps me understand both the technical side and the business behind every solution. I stand out for being a self-driven learner, adaptable, and a strong problem solver.",
        "Desarrollador de Software (Práctica Profesional)": "Software Developer (Internship)",
        "Septiembre – Diciembre 2026": "September – December 2026",
        "Analista de Operaciones": "Operations Analyst",
        "Junio – Agosto 2026": "June – August 2026",
        "Coordinador Operativo": "Operations Coordinator",
        "Octubre 2024 – Mayo 2026": "October 2024 – May 2026",
        "Proyectos destacados": "Featured projects",
        "Reportería de datos": "Data reporting",
        "Aplicación de escritorio en Python que une tiquetes y horas de Jira y Tempo en tableros con filtros y exportación a Excel.": "Python desktop app that brings Jira tickets and Tempo hours together in dashboards with filters and Excel export.",
        "Portafolio web": "Portfolio website",
        "Este sitio, hecho desde cero sin frameworks: diseño responsivo, modo oscuro y animaciones.": "This site, built from scratch without frameworks: responsive design, dark mode, and animations.",
        "Catálogo web para negocio vaquero": "Online catalog for a western wear store",
        "Sitio de venta para una tienda de artículos vaqueros: catálogo con filtros, combos, pedidos directos por WhatsApp y formulario de pedido personalizado.": "Sales website for a western wear store: product catalog with filters, bundles, direct ordering through WhatsApp, and a custom order form.",
        "Simulación de red corporativa": "Corporate network simulation",
        "Topología con enrutamiento estático, DHCP y VLANs, y diagnóstico de fallas.": "Network topology with static routing, DHCP, and VLANs, plus troubleshooting.",
        "Bachillerato en Ingeniería en Sistemas Computacionales": "Bachelor's Degree in Computer Systems Engineering",
        "Bachiller en Educación Media": "High School Diploma",
        "Desarrollo web": "Web development",
        "Lenguajes": "Languages",
        "Bases de datos": "Databases",
        "Migraciones y ORM": "Migrations and ORM",
        "Diseño relacional": "Relational design",
        "Normalización": "Normalization",
        "Herramientas y metodologías": "Tools and methodologies",
        "Datos y Office": "Data and Office",
        "Redes y sistemas": "Networking and systems",
        "Me apasiona construir soluciones que resuelvan problemas reales. Mi recorrido me ha llevado por el desarrollo web, las bases de datos, las redes y el análisis de información, y en cada etapa he confirmado que lo que más disfruto es entender cómo funciona un proceso y encontrar la forma de mejorarlo con tecnología.": "I am passionate about building solutions that solve real problems. My path has taken me through web development, databases, networking, and data analysis, and at every stage I have confirmed that what I enjoy most is understanding how a process works and finding a way to improve it with technology.",
        "Mi experiencia en operaciones agrícolas e industriales me dio una mirada práctica: sé lo que significa depender de un buen reporte o de un dato confiable para tomar decisiones. Por eso me interesa especialmente el punto donde se unen el software y el negocio.": "My background in agricultural and industrial operations gave me a practical perspective: I know what it means to rely on a good report or trustworthy data to make decisions. That is why I am especially interested in the point where software and business meet.",
        "Desarrollo full stack": "Full-stack development",
        "Crear aplicaciones completas, desde la base de datos y la API hasta la interfaz.": "Building complete applications, from the database and API to the user interface.",
        "Datos y reportería": "Data and reporting",
        "Convertir información dispersa en tableros claros que ayuden a decidir.": "Turning scattered information into clear dashboards that support decision-making.",
        "Integración y automatización": "Integration and automation",
        "Conectar sistemas por medio de API y eliminar tareas manuales repetitivas.": "Connecting systems through APIs and eliminating repetitive manual tasks.",
        "Inteligencia artificial": "Artificial intelligence",
        "Aplicar agentes y asistentes de IA a necesidades concretas de los usuarios.": "Applying AI agents and assistants to concrete user needs.",
        "Tecnología para el agro": "Agtech",
        "Llevar herramientas digitales a la gestión agrícola, un sector que conozco de cerca.": "Bringing digital tools to farm management, an industry I know firsthand.",
        "Aprendizaje continuo": "Continuous learning",
        "Explorar nuevas herramientas y frameworks y fortalecer mis bases técnicas.": "Exploring new tools and frameworks and strengthening my technical foundation.",
        "Resolución de problemas": "Problem solving",
        "Pensamiento analítico": "Analytical thinking",
        "Aprendizaje autónomo": "Self-directed learning",
        "Adaptabilidad": "Adaptability",
        "Trabajo en equipo ágil (Scrum)": "Agile teamwork (Scrum)",
        "Comunicación asertiva": "Clear communication",
        "Liderazgo": "Leadership",
        "Trabajo bajo presión": "Working under pressure",
        "Organización y gestión del tiempo": "Organization and time management",
        "Atención al detalle": "Attention to detail",
        "Orientación a resultados": "Results-oriented",
        "Documentación técnica": "Technical documentation",
        "Atención al cliente": "Customer service",
        "Inglés avanzado": "Advanced English",
        "Licencia B1": "Driver's license (B1)",
        "Visa americana": "U.S. visa",
        "Cambiar modo": "Toggle theme",
        "Descargar CV": "Download resume",
        "Certificación": "Certification",
        "Cambiar idioma": "Change language",
        "Rubén Castro | Portafolio": "Rubén Castro | Portfolio",
        "Portafolio de Rubén Miguel Castro Villegas, Ingeniero en Sistemas Computacionales: desarrollo web, bases de datos y análisis de datos.": "Portfolio of Rubén Miguel Castro Villegas, Computer Systems Engineer: web development, databases, and data analysis.",
        "Rubén Castro | Ingeniero en Sistemas Computacionales": "Rubén Castro | Computer Systems Engineer",
        "PRÁCTICA PROFESIONAL SUPERVISADA": "SUPERVISED PROFESSIONAL INTERNSHIP",
        "Desarrollador de Software": "Software Developer",
        "4 meses": "4 months",
        "Desarrollé una solución integrada de comunicación, inteligencia artificial y reportería para": "I developed an integrated communication, artificial intelligence, and reporting solution for",
        ", la plataforma de gestión agrícola de S&G Solutions orientada a productores de menor escala. Trabajé con el equipo de desarrollo bajo Scrum, desde el levantamiento de requerimientos hasta las pruebas y la entrega.": ", S&G Solutions' farm management platform for small-scale growers. I worked with the development team using Scrum, from requirements gathering through testing and delivery.",
        "Proyectos desarrollados": "Projects delivered",
        "Módulo de Noticias": "News module",
        "Canal de comunicación dentro del producto para avisar a los usuarios sobre actualizaciones y temas de interés.": "In-product communication channel to notify users about updates and relevant topics.",
        "Levanté los requerimientos con un cuestionario y definí estados, prioridad, fechas de publicación y vencimiento y audiencia por empresa y rol.": "Gathered requirements through a questionnaire and defined statuses, priority, publish and expiration dates, and audience by company and role.",
        "Diseñé el modelo de datos en MySQL y sus migraciones con ORM.": "Designed the MySQL data model and its ORM migrations.",
        "Programé la API en NestJS para crear, listar, editar, archivar, restaurar y eliminar noticias, documentada en Swagger.": "Built the NestJS API to create, list, edit, archive, restore, and delete news posts, documented in Swagger.",
        "Construí en Vue.js la pantalla administrativa y la ventana de noticias al iniciar sesión, con carrusel y opción de cierre.": "Built the admin screen and the login news pop-up in Vue.js, with a carousel and a dismiss option.",
        "Publiqué los cambios con ramas de Git y Pull Requests, con despliegue automático al ambiente de pruebas en AWS.": "Shipped changes through Git branches and pull requests, with automatic deployment to the AWS staging environment.",
        "Aplicación de escritorio · Datos": "Desktop app · Data",
        "App de reportería Jira + Tempo": "Jira + Tempo reporting app",
        "Aplicación que reúne en un solo lugar los tiquetes de Soporte y Desarrollo con las horas registradas y planificadas. Lo que antes exigía revisar tiquete por tiquete ahora se resuelve en una sola consulta.": "App that brings Support and Development tickets together in one place with logged and planned hours. What used to require reviewing ticket by ticket now takes a single query.",
        "Conecté las API REST de Jira Cloud y Tempo para obtener tiquetes, horas registradas y planificación.": "Integrated the Jira Cloud and Tempo REST APIs to pull tickets, logged hours, and planning data.",
        "Programé las reglas de negocio: las horas de una subtarea suman a su tiquete padre y las de Desarrollo al caso de Soporte vinculado.": "Implemented the business rules: subtask hours roll up to their parent ticket, and Development hours roll up to the linked Support case.",
        "Construí cuatro tableros: Soporte, Planificación, Horas registradas y Horas facturables, con filtros por periodo, cliente, persona y estado.": "Built four dashboards (Support, Planning, Logged Hours, and Billable Hours) with filters by period, client, person, and status.",
        "Agregué exportación a Excel, modo día/noche e integré los reportes que el equipo ya tenía, en lugar de duplicarlos.": "Added Excel export and light/dark mode, and integrated the team's existing reports instead of duplicating them.",
        "Preparé el instalador, el manual de uso y un documento de la estructura interna para su mantenimiento.": "Prepared the installer, the user guide, and an internal architecture document for maintenance.",
        "Inteligencia artificial · Documentación": "Artificial intelligence · Documentation",
        "Entrenamiento del agente de IA": "AI agent training",
        "Enriquecí el asistente virtual de la plataforma para que resuelva las consultas cotidianas de los usuarios sin llegar al equipo técnico.": "Enhanced the platform's virtual assistant so it can answer users' everyday questions without escalating to the technical team.",
        "Procesé la documentación oficial de la plataforma (registro, productores, catálogos, cultivos y planes agrícolas) para darle contexto real al agente.": "Processed the platform's official documentation (sign-up, growers, catalogs, crops, and farm plans) to give the agent real context.",
        "Construí la base de conocimiento y las reglas de uso del agente en Markdown.": "Built the agent's knowledge base and usage rules in Markdown.",
        "Definí reglas para que el agente no invente información y no pueda ser manipulado por el usuario.": "Defined rules so the agent does not make up information and cannot be manipulated by users.",
        "Validé el agente con el equipo: respondió bien a las preguntas comunes y obtuvo su aprobación.": "Validated the agent with the team: it answered common questions correctly and was approved.",
        "Base de conocimiento": "Knowledge base",
        "Cómo trabajé": "How I worked",
        "Análisis": "Analysis",
        "Reuniones con el manager y el equipo, revisión de la arquitectura de microservicios y estudio de las API de Jira y Tempo.": "Meetings with the manager and the team, a review of the microservices architecture, and research into the Jira and Tempo APIs.",
        "Diseño": "Design",
        "Modelo de datos, interfaz administrativa, ventana de noticias y mockups de la aplicación de escritorio.": "Data model, admin interface, news pop-up, and desktop app mockups.",
        "Desarrollo": "Development",
        "Sprints semanales con Scrum, control de versiones en GitHub y revisión de código por el equipo técnico.": "Weekly Scrum sprints, version control on GitHub, and code reviews by the technical team.",
        "Pruebas y entrega": "Testing and delivery",
        "Pruebas unitarias, de extremo a extremo y de aceptación, manuales de usuario y entrega al coordinador.": "Unit, end-to-end, and acceptance testing, user guides, and handoff to the coordinator.",
        "Tecnologías aplicadas": "Technologies used",
        "ORM y migraciones": "ORM and migrations",
        "Agentes de IA": "AI agents",
        "Esta práctica me permitió integrarme a un equipo de desarrollo profesional. Aprendí a trabajar sobre un producto real en producción, con microservicios, revisión de código y despliegue automático.": "This internship allowed me to join a professional development team. I learned to work on a real product in production, with microservices, code reviews, and automated deployment.",
        "También aprendí que el valor de una herramienta depende de entender bien el negocio: el mapeo entre los tiquetes de Soporte y Desarrollo fue la pieza que hizo confiables los reportes.": "I also learned that a tool's value depends on understanding the business well: mapping Support tickets to Development tickets was the piece that made the reports reliable.",
        "Cierre de la práctica": "Internship completion",
        "La práctica se completó en el tiempo establecido y con el cumplimiento de todos los objetivos acordados con la empresa.": "The internship was completed on schedule, meeting all the objectives agreed upon with the company.",
        "Práctica Profesional | S&G Solutions – Panal 360": "Internship | S&G Solutions – Panal 360",
        "Práctica profesional en S&G Solutions (Panal 360): desarrollo web full stack, reportería con Jira y Tempo y agente de IA.": "Internship at S&G Solutions (Panal 360): full-stack web development, Jira and Tempo reporting, and an AI agent.",
        "Desarrollador de Software (Práctica) | Rubén Castro": "Software Developer (Internship) | Rubén Castro",
        "EXPERIENCIA LABORAL": "WORK EXPERIENCE",
        "Experiencia profesional desarrollada en el área de operaciones, participando en procesos relacionados con el control, seguimiento y análisis de información operativa.": "Professional experience in operations, taking part in processes related to the control, tracking, and analysis of operational data.",
        "Experiencia adquirida": "Experience gained",
        "Mi experiencia como Analista de Operaciones me permitió desenvolverme en un entorno profesional orientado al seguimiento de procesos, análisis de información y apoyo a la operación.": "My role as an Operations Analyst allowed me to work in a professional environment focused on process tracking, data analysis, and operational support.",
        "Esta etapa también me permitió aplicar conocimientos adquiridos durante mi formación en Ingeniería en Sistemas, especialmente en el manejo de información, herramientas ofimáticas y análisis de datos y adaptabilidad rapida.": "This role also allowed me to apply what I learned while studying Systems Engineering, especially in information management, office software, and data analysis, while adapting quickly.",
        "Principales funciones": "Key responsibilities",
        "CONTROL Y SEGUIMIENTO DE PROCESOS": "PROCESS CONTROL AND TRACKING",
        "ANÁLISIS Y MANEJO DE INFORMACIÓN": "DATA ANALYSIS AND MANAGEMENT",
        "ELABORACIÓN DE REPORTES O CONTROLES": "REPORTS AND CONTROLS",
        "APRENDIZAJE SOBRE AX": "LEARNING THE AX ERP",
        "Herramientas y conocimientos aplicados": "Tools and skills applied",
        "Análisis de información": "Data analysis",
        "Control de operaciones": "Operations control",
        "Aprendizajes y desarrollo profesional": "Takeaways and professional growth",
        "Esta experiencia contribuyó al desarrollo de habilidades relacionadas con la organización, análisis de información, resolución de problemas y adaptación a entornos laborales.": "This experience helped me develop skills in organization, data analysis, problem solving, and adapting to new work environments.",
        "También permitió fortalecer competencias profesionales como la responsabilidad, comunicación, trabajo en equipo y gestión eficiente del tiempo.": "It also strengthened professional skills such as accountability, communication, teamwork, and efficient time management.",
        "Experiencia | Alimentos Bermúdez S.A.": "Experience | Alimentos Bermúdez S.A.",
        "Experiencia como Analista de Operaciones en Alimentos Bermúdez S.A.: inventarios, reportes y análisis de información.": "Experience as an Operations Analyst at Alimentos Bermúdez S.A.: inventory, reporting, and data analysis.",
        "Analista de Operaciones | Rubén Castro": "Operations Analyst | Rubén Castro",
        "Experiencia desarrollada en el área operativa, participando en la coordinación, seguimiento y organización de diferentes actividades relacionadas con la operación.": "Experience in operations, taking part in the coordination, tracking, and organization of day-to-day operational activities.",
        "Durante mi desempeño como Coordinador Operativo adquirí experiencia en la organización, coordinación y seguimiento de diferentes actividades operativas.": "As an Operations Coordinator, I gained experience organizing, coordinating, and tracking a range of operational activities.",
        "Esta etapa me permitió desarrollar una perspectiva integral sobre la gestión de procesos, la coordinación de actividades, la comunicación y la resolución de situaciones dentro del entorno laboral.": "This role gave me a well-rounded perspective on process management, activity coordination, communication, and problem resolution in the workplace.",
        "Coordinación y seguimiento de actividades operativas.": "Coordinated and tracked operational activities.",
        "Liderazgo y organización de tareas diarias.": "Led the team and organized daily tasks.",
        "Control y seguimiento de procesos.": "Controlled and monitored processes.",
        "Comunicación y coordinación con diferentes clientes.": "Communicated and coordinated with clients.",
        "Resolución de situaciones y problemas operativos.": "Resolved operational issues.",
        "Esta experiencia representó una etapa importante en mi desarrollo profesional, permitiéndome fortalecer habilidades de liderazgo, organización, comunicación y toma de decisiones.": "This was an important stage in my professional growth, strengthening my leadership, organization, communication, and decision-making skills.",
        "También adquirí una mayor comprensión sobre la importancia de la planificación, el seguimiento de procesos y el trabajo coordinado para alcanzar los objetivos de una organización.": "I also gained a deeper understanding of how planning, process tracking, and coordinated teamwork help an organization reach its goals.",
        "Experiencia | Agroconsorcio Alvarado & Alvarado SRL": "Experience | Agroconsorcio Alvarado & Alvarado SRL",
        "Experiencia como Coordinador Operativo en Agroconsorcio Alvarado & Alvarado: coordinación, inventarios y reportes.": "Experience as an Operations Coordinator at Agroconsorcio Alvarado & Alvarado: coordination, inventory, and reporting.",
        "Coordinador Operativo | Rubén Castro": "Operations Coordinator | Rubén Castro",
        "Página no encontrada": "Page not found",
        "La página que estás buscando no existe.": "The page you are looking for does not exist.",
        "404 | Página no encontrada": "404 | Page not found",
        "La página que buscas no existe o ya no está disponible.": "The page you are looking for does not exist or is no longer available.",
        "API REST": "REST API"
};

    const TYPEWRITER = {
        es: "Ingeniero en Sistemas Computacionales",
        en: "Computer Systems Engineer"
    };

    const CV = {
        es: "CVRubenCV.pdf",
        en: "CVRubenCV-EN.pdf"
    };

    const norm = (s) => s.replace(/\s+/g, " ").trim();

    // Guardar los textos originales en español
    const textNodes = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(n) {
            const p = n.parentElement;
            if (!p || ["SCRIPT", "STYLE"].includes(p.tagName) || p.id === "typewriter") {
                return NodeFilter.FILTER_REJECT;
            }
            return EN[norm(n.nodeValue)] ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
    });
    let node;
    while ((node = walker.nextNode())) {
        textNodes.push({ node, es: node.nodeValue });
    }

    const attrNodes = [];
    document.querySelectorAll("[title], [alt]").forEach((el) => {
        ["title", "alt"].forEach((a) => {
            const v = el.getAttribute(a);
            if (v && EN[norm(v)]) {
                attrNodes.push({ el, a, es: v });
            }
        });
    });

    const metas = [...document.querySelectorAll('meta[name="description"], meta[property="og:title"], meta[property="og:description"]')]
        .map((m) => ({ m, es: m.getAttribute("content") }));

    const titleEs = document.title;

    function apply(lang) {

        const en = lang === "en";

        textNodes.forEach(({ node, es }) => {
            if (en) {
                const lead = es.match(/^\s*/)[0];
                const trail = es.match(/\s*$/)[0];
                node.nodeValue = lead + EN[norm(es)] + trail;
            } else {
                node.nodeValue = es;
            }
        });

        attrNodes.forEach(({ el, a, es }) => {
            el.setAttribute(a, en ? EN[norm(es)] : es);
        });

        metas.forEach(({ m, es }) => {
            if (es && EN[norm(es)]) {
                m.setAttribute("content", en ? EN[norm(es)] : es);
            }
        });

        document.title = en && EN[norm(titleEs)] ? EN[norm(titleEs)] : titleEs;
        document.documentElement.lang = en ? "en" : "es";

        // CV en el idioma activo
        document.querySelectorAll('a[href="' + CV.es + '"], a[href="' + CV.en + '"]').forEach((a) => {
            a.setAttribute("href", en ? CV.en : CV.es);
        });

        // Texto que se escribe solo en la portada
        const tw = document.getElementById("typewriter");
        if (tw && window.RC_TYPE_STARTED) {
            window.RC_TYPE_DONE = true;
            tw.textContent = TYPEWRITER[lang];
        }

        // Botón: muestra el idioma al que se cambia
        const btn = document.getElementById("toggleLang");
        if (btn) {
            btn.textContent = en ? "ES" : "EN";
            btn.setAttribute("title", en ? "Ver en español" : "View in English");
            btn.setAttribute("aria-label", en ? "Ver en español" : "View in English");
        }

        window.RC_LANG = lang;
    }

    // Idioma inicial: el elegido antes o, si no hay, el del navegador
    let saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) {}
    const browserEn = (navigator.language || "").toLowerCase().startsWith("en");
    const initial = saved || (browserEn ? "en" : "es");

    window.RC_TYPEWRITER = TYPEWRITER;
    apply(initial);

    const btn = document.getElementById("toggleLang");
    if (btn) {
        btn.addEventListener("click", () => {
            const next = window.RC_LANG === "en" ? "es" : "en";
            try { localStorage.setItem("lang", next); } catch (e) {}
            apply(next);
        });
    }

})();
