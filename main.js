(() => {
  "use strict";

  /* ================= DATA ================= */

  const CATS = {
    java: { en: "Java", es: "Java" },
    web:  { en: "Web & Mobile", es: "Web y móvil" },
    data: { en: "Data & AI", es: "Datos e IA" },
    net:  { en: "Networks & IoT", es: "Redes e IoT" },
  };

  const CAT_INFO = {
    all:  { en: "Everything, from first-year Java to 5G cores.", es: "Todo, desde el Java de primer año hasta cores 5G." },
    java: { en: "Backends, distributed systems and data structures.", es: "Backends, sistemas distribuidos y estructuras de datos." },
    web:  { en: "Products people tap, click and track in real time.", es: "Productos que la gente toca, clica y sigue en tiempo real." },
    data: { en: "Vision, language and prediction — models that ship.", es: "Visión, lenguaje y predicción — modelos que se despliegan." },
    net:  { en: "Cores, VLANs, IPv6 and sensors on the wire.", es: "Cores, VLANs, IPv6 y sensores en la red." },
  };

  const PLAYLISTS = [
    { id: "1cwnHVVGEemgPGCLBHrLW3", term: "2026-II", note: "just a common guy", artists: ["Cris MJ", "Frah Quintale", "Eslabon Armado", "a6el"] },
    { id: "0tgAT1XrLpFjZerXohOFcx", term: "2026-I", note: "red malboro", artists: ["TheFrenchKris", "Milo j", "Alvaro Diaz", "Travis Scott"] },
    { id: "2nVT1lZJpmFnAneOQWAxN7", term: "2025-II", note: "no man's land", artists: ["Zartmann", "ENNIO", "Mac Miller", "Kevin Kaarl"] },
    { id: "2L3w4rKlRymzODSdKD2VTN", term: "2025-I", note: "once upon a time", artists: ["Kevin Kaarl", "Mac Miller", "Eslabon Armado", "Milky Chance"] },
  ];

  // Screenshots from each repo (assets/projects/<file>.jpg), keyed by project title.
  const SHOTS = {
    "SISCOM": [
      ["siscom-1", "Grafana overview: plot status and agronomic gauges", "Vista general en Grafana: estado de parcelas e indicadores agronómicos"],
      ["siscom-2", "Per-plot detail with the raw environmental variables", "Detalle por parcela con las variables ambientales"],
      ["siscom-3", "Node-RED flow computing indicators into InfluxDB", "Flujo de Node-RED que calcula indicadores hacia InfluxDB"],
    ],
    "5G in a Box": [
      ["5g-1", "A phone on the private 5G network running a speed test", "Un celular en la red 5G privada haciendo una prueba de velocidad"],
      ["5g-2", "BLER vs. SNR for the 29 MCS (LDPC + QAM)", "BLER vs. SNR para los 29 MCS (LDPC + QAM)"],
      ["5g-3", "Spectrogram of the captured NR carrier", "Espectrograma de la portadora NR capturada"],
    ],
    "Fruit Quality Vision": [
      ["fruit-1", "Segmentation: original photo, background removed, mask", "Segmentación: foto original, fondo removido y máscara"],
      ["fruit-2", "Pipeline: preprocessing → three models → quality and size", "Pipeline: preprocesamiento → tres modelos → calidad y tamaño"],
      ["fruit-3", "Confusion matrices on validation, test and external photos", "Matrices de confusión en validación, test y fotos externas"],
    ],
    "Reddit Sentiment": [
      ["reddit-1", "Most frequent words in positive comments", "Palabras más frecuentes en comentarios positivos"],
      ["reddit-2", "Accuracy and F1 across the five models", "Accuracy y F1 de los cinco modelos"],
      ["reddit-3", "LSTM training curves", "Curvas de entrenamiento de la LSTM"],
    ],
    "ZARU": [
      ["zaru-a", "Live operations dashboard: every vehicle grouped by wash stage", "Dashboard operativo en vivo: cada vehículo agrupado por etapa del lavado"],
      ["zaru-b", "Per-location branding with a live preview of the customer view", "Branding por sede con vista previa en vivo de lo que ve el cliente"],
      ["zaru-c", "Admin entry: \"every car, on time and spotless\"", "Entrada del panel: \"cada carro, a tiempo y reluciente\""],
    ],
    "Movi": [
      ["movi-1", "Movi understanding a free-text case with Gemini", "Movi entendiendo un caso en texto libre con Gemini"],
      ["movi-2", "Main menu inside Telegram", "Menú principal dentro de Telegram"],
      ["movi-3", "The iTop service desk receiving the tickets", "La mesa de servicio iTop recibiendo los tickets"],
    ],
  };
  const shotsOf = (p) => (SHOTS[p.title] || []).map(([file, en, es]) => ({ src: `assets/projects/${file}.jpg`, en, es }));

  const gh = (repo) => `https://github.com/${repo}`;
  const yt = (id) => `https://youtu.be/${id}`;

  const PROJECTS = [
    {
      title: "Icesi Activa", year: 2026, cats: ["java", "web"],
      team: { en: "Solo", es: "Individual" },
      course: { en: "Computing II · Web Development", es: "Computación II · Desarrollo Web" },
      en: "Wellness platform for the university: students build workout routines, log progress and chat with certified trainers in real time. A Spring Boot REST API with JWT and role-based access, a React 19 + TypeScript SPA that talks to it over REST and STOMP websockets, deployed on AWS.",
      es: "Plataforma de bienestar para la universidad: los estudiantes arman rutinas, registran su progreso y chatean en tiempo real con entrenadores certificados. API REST en Spring Boot con JWT y control de acceso por roles, y una SPA en React 19 + TypeScript que la consume por REST y websockets STOMP, desplegada en AWS.",
      stack: ["Spring Boot", "JWT", "Thymeleaf", "React 19", "TypeScript", "TanStack Query", "Redux", "AWS EC2 + RDS"],
      links: [
        { en: "Backend", es: "Backend", url: gh("Computacion-2/proyecto-final-printline") },
        { en: "Frontend", es: "Frontend", url: gh("sjrengifo/icesi-activa-frontend") },
        { en: "Video", es: "Video", url: yt("T8uCPD-GVuE") },
      ],
    },
    {
      title: "FitCampus", year: 2026, cats: ["java"],
      team: { en: "Team of 5", es: "Equipo de 5" },
      course: { en: "Polyglot persistence", es: "Persistencia políglota" },
      en: "Training and progress platform designed around polyglot persistence: users, roles and permissions live in PostgreSQL, while exercises, routines and progress logs are embedded MongoDB documents. Spring Security with BCrypt and method-level authorization, server-rendered views and PDF reports.",
      es: "Plataforma de entrenamiento y progreso diseñada con persistencia políglota: usuarios, roles y permisos viven en PostgreSQL, mientras ejercicios, rutinas y registros de progreso son documentos embebidos en MongoDB. Spring Security con BCrypt y autorización por método, vistas renderizadas en servidor y reportes PDF.",
      stack: ["Spring Boot", "PostgreSQL", "MongoDB", "Spring Security", "Thymeleaf", "OpenPDF"],
      links: [{ en: "Code", es: "Código", url: gh("cristalNova/mongos-sid-2026") }],
    },
    {
      title: "MIO Speed Grid", year: 2025, cats: ["java"],
      team: { en: "Team of 3", es: "Equipo de 3" },
      course: { en: "Distributed computing", es: "Computación distribuida" },
      en: "Distributed system that computes the average speed on every arc of Cali's SITM-MIO bus network. A master coordinator splits millions of historical GPS datagrams across worker machines over ZeroC Ice RPC, aggregates their results and also processes a live data stream.",
      es: "Sistema distribuido que calcula la velocidad promedio en cada arco de la red de buses SITM-MIO de Cali. Un coordinador maestro reparte millones de datagramas GPS históricos entre máquinas worker vía RPC con ZeroC Ice, agrega sus resultados y además procesa un flujo de datos en tiempo real.",
      stack: ["Java", "ZeroC Ice", "Slice", "Master / workers", "Streaming"],
      links: [{ en: "Code", es: "Código", url: gh("sjrengifo/mio-distributed-speed-analytics") }],
    },
    {
      title: "Farm Sim", year: 2024, cats: ["java"],
      team: { en: "Team of 3", es: "Equipo de 3" },
      course: { en: "Algorithms & Programming II", es: "Algoritmos y Programación II" },
      en: "2D farming game built with JavaFX: tile-based maps and screens, animals that move on their own threads, tools and inventory, and an achievements system stored in a binary search tree.",
      es: "Juego de granja 2D en JavaFX: mapas por casillas y varias pantallas, animales que se mueven en sus propios hilos, herramientas e inventario, y un sistema de logros almacenado en un árbol binario de búsqueda.",
      stack: ["Java", "JavaFX", "Threads", "BST", "Canvas"],
      links: [{ en: "Code", es: "Código", url: gh("sjrengifo/farm-sim-javafx") }],
    },
    {
      title: "Seasonal Farm Inventory", year: 2024, cats: ["java"],
      team: { en: "Team of 3", es: "Equipo de 3" },
      course: { en: "Algorithms & Programming II", es: "Algoritmos y Programación II" },
      en: "Console system to plant, harvest and store crops by season inside chests. Every structure — inventory, plantations, chest storage — is a hand-written linked list with sorting, search and file persistence, covered by JUnit tests.",
      es: "Sistema de consola para plantar, cosechar y guardar cultivos por temporada en cofres. Cada estructura —inventario, plantaciones, almacenamiento— es una lista enlazada implementada a mano, con ordenamiento, búsqueda y persistencia en archivos, probada con JUnit.",
      stack: ["Java", "Linked lists", "Comparators", "JUnit"],
      links: [{ en: "Code", es: "Código", url: gh("sjrengifo/farm-inventory-linked-lists") }],
    },
    {
      title: "SISCOM", year: 2026, cats: ["net", "data"],
      team: { en: "Team of 2", es: "Equipo de 2" },
      course: { en: "Systems & Communications I", es: "Sistemas y Comunicaciones I" },
      en: "IoT platform that monitors sugarcane and rice plots in Colombia. 32 simulated sensors publish over MQTT, Node-RED ingests into InfluxDB, a pipeline derives 5 agronomic indicators, 24 thresholds fire alerts, Random Forest and Gradient Boosting forecast conditions and Grafana shows it all live — reproducible with Docker.",
      es: "Plataforma IoT que monitorea parcelas de caña y arroz en Colombia. 32 sensores simulados publican por MQTT, Node-RED ingiere en InfluxDB, un pipeline calcula 5 indicadores agronómicos, 24 umbrales disparan alertas, Random Forest y Gradient Boosting predicen condiciones y Grafana lo muestra en vivo — reproducible con Docker.",
      stack: ["MQTT", "Node-RED", "InfluxDB", "Grafana", "scikit-learn", "Docker"],
      links: [{ en: "Code", es: "Código", url: gh("sjrengifo/siscom-iot-crop-monitoring") }],
    },
    {
      title: "5G in a Box", year: 2026, cats: ["net"],
      team: { en: "Team", es: "Equipo" },
      course: { en: "Systems & Communications II", es: "Sistemas y Comunicaciones II" },
      en: "A full 5G Standalone network in containers: an Open5GS core with one network function per container, plus a srsRAN gNB and srsUE talking over a ZeroMQ-simulated radio, so the real NR stack runs end to end. Each 3GPP interface group has its own bridge for clean captures, and it can be split across a Raspberry Pi 5 and a PC.",
      es: "Una red 5G Standalone completa en contenedores: core Open5GS con una función de red por contenedor, y un gNB srsRAN y un srsUE comunicados por una radio simulada con ZeroMQ, de modo que la pila NR real corre de punta a punta. Cada grupo de interfaces 3GPP tiene su propio bridge para capturas limpias, y puede repartirse entre una Raspberry Pi 5 y un PC.",
      stack: ["Open5GS", "srsRAN", "Docker", "ZeroMQ", "Wireshark", "Raspberry Pi 5"],
      links: [{ en: "Code", es: "Código", url: gh("JuanJDlp/srsran-open5gs-network") }],
    },
    {
      title: "Pacific Edge Network", year: 2026, cats: ["net"],
      team: { en: "Team", es: "Equipo" },
      course: { en: "Platforms · Infrastructure", es: "Plataformas · Infraestructura" },
      en: "Community edge network that serves educational and multimedia content with no Internet. A Mini PC router and a Raspberry Pi content node over a VLAN-segmented switch deliver dual-stack IPv4/IPv6, Kea DHCP, BIND9 with DNSSEC and DNS64, Squid cache, captive portal, offline CDN, Matrix messaging and NTP.",
      es: "Red comunitaria de borde que sirve contenido educativo y multimedia sin Internet. Un Mini PC como router y una Raspberry Pi como nodo de contenido, sobre un switch segmentado por VLANs, ofrecen doble pila IPv4/IPv6, DHCP con Kea, BIND9 con DNSSEC y DNS64, caché Squid, portal cautivo, CDN offline, mensajería Matrix y NTP.",
      stack: ["Linux", "VLAN 802.1Q", "IPv6", "BIND9 · DNSSEC", "Kea", "Squid", "Ansible"],
      links: [{ en: "Code", es: "Código", url: gh("JuanJDlp/pacific-edge-network") }],
    },
    {
      title: "Salud Móvil Network Kit", year: 2026, cats: ["net"],
      team: { en: "Team", es: "Equipo" },
      course: { en: "Platforms", es: "Plataformas" },
      en: "Network for a portable health kit: an Ubuntu router/firewall with nftables zones, Kea DHCP, radvd and a captive portal, a MikroTik switch with VLAN filtering and a multi-SSID access point that keeps clinic and community traffic apart — all deployed with idempotent Ansible roles.",
      es: "Red para un kit de salud portátil: un router/firewall Ubuntu con zonas en nftables, DHCP con Kea, radvd y portal cautivo, un switch MikroTik con VLAN filtering y un AP multi-SSID que separa el tráfico clínico del comunitario — todo desplegado con roles idempotentes de Ansible.",
      stack: ["nftables", "Kea", "radvd", "MikroTik", "IPv6", "Ansible"],
      links: [{ en: "Code", es: "Código", url: gh("kitsalud-movil-plats1/network") }],
    },
    {
      title: "ESP32 Motion Telemetry", year: 2025, cats: ["net", "java"],
      team: { en: "Solo", es: "Individual" },
      course: { en: "Intro to Telematics", es: "Introducción a la Telemática" },
      en: "Motion capture from sensor to chart: an ESP32 reads an MPU6050 accelerometer/gyroscope and streams samples over MQTT and HTTP to a Spring Boot API that stores them per patient and runs a DFT for frequency analysis, with a web dashboard that plots each sample.",
      es: "Captura de movimiento del sensor a la gráfica: un ESP32 lee un acelerómetro/giroscopio MPU6050 y envía muestras por MQTT y HTTP a una API en Spring Boot que las guarda por paciente y aplica una DFT para análisis en frecuencia, con un panel web que grafica cada muestra.",
      stack: ["ESP32", "C++", "MPU6050", "MQTT", "Spring Boot", "DFT"],
      links: [{ en: "Code", es: "Código", url: gh("sjrengifo/esp32-motion-telemetry") }],
    },
    {
      title: "Fruit Quality Vision", year: 2026, cats: ["data"],
      team: { en: "Team of 3", es: "Equipo de 3" },
      course: { en: "Algorithms & Programming III", es: "Algoritmos y Programación III" },
      en: "Computer-vision system that grades a fruit from a single photo as good, defective or rotten and estimates its diameter using a coin as scale reference. An SVM on handcrafted features, a CNN from scratch and EfficientNetB0 transfer learning compared under CRISP-DM; the deployed model reaches 0.85 macro-F1 on test.",
      es: "Sistema de visión por computador que clasifica una fruta a partir de una foto como buena, defectuosa o podrida y estima su diámetro usando una moneda como referencia de escala. Compara una SVM con rasgos manuales, una CNN desde cero y transfer learning con EfficientNetB0 bajo CRISP-DM; el modelo desplegado logra 0.85 de F1-macro en test.",
      stack: ["TensorFlow", "EfficientNet", "OpenCV", "scikit-learn", "Streamlit"],
      links: [
        { en: "Code", es: "Código", url: gh("sjrengifo/fruit-quality-classification") },
        { en: "Live app", es: "App en vivo", url: "https://fruit-quality-classification-2026.streamlit.app" },
        { en: "Video", es: "Video", url: yt("cBUN3ciaAEE") },
      ],
    },
    {
      title: "ResumeLens", year: 2026, cats: ["data"],
      team: { en: "Team of 3", es: "Equipo de 3" },
      course: { en: "Discrete Structures III", es: "Computación y Estructuras Discretas III" },
      en: "Résumé screening built on formal languages: regular expressions extract information, finite-state transducers normalize variants (JS → JavaScript), finite automata check each role's qualification pattern and a context-free grammar DSL validates the final candidate profile.",
      es: "Filtro de hojas de vida construido sobre lenguajes formales: expresiones regulares extraen la información, transductores de estados finitos normalizan variantes (JS → JavaScript), autómatas finitos verifican el patrón de cada perfil y una gramática libre de contexto (DSL) valida el perfil final del candidato.",
      stack: ["Python", "Regex", "Transducers", "DFA / ε-NFA", "textX", "Streamlit"],
      links: [
        { en: "Code", es: "Código", url: gh("danielbau26/ResumeLens") },
        { en: "Live app", es: "App en vivo", url: "https://discretefarmers-resumelens.streamlit.app/" },
      ],
    },
    {
      title: "Reddit Sentiment", year: 2026, cats: ["data"],
      team: { en: "Team of 3", es: "Equipo de 3" },
      course: { en: "Discrete Structures III", es: "Computación y Estructuras Discretas III" },
      en: "Positive vs. negative sentiment on short, noisy Reddit comments (GoEmotions, 54k). Compares a baseline, a dense network, a vanilla RNN, an LSTM and a fine-tuned DistilBERT, and relates how each one handles memory to Turing machine concepts.",
      es: "Sentimiento positivo vs. negativo en comentarios cortos y ruidosos de Reddit (GoEmotions, 54 mil). Compara una línea base, una red densa, una RNN, una LSTM y un DistilBERT ajustado, y relaciona cómo maneja cada uno la memoria con conceptos de máquinas de Turing.",
      stack: ["TensorFlow", "PyTorch", "Transformers", "LSTM", "NLTK"],
      links: [{ en: "Code", es: "Código", url: gh("sjrengifo/reddit-sentiment-neural-nets") }],
    },
    {
      title: "Sugarcane Yield Analytics", year: 2026, cats: ["data"],
      team: { en: "Solo", es: "Individual" },
      course: { en: "Predictive analytics lab", es: "Laboratorio de analítica predictiva" },
      en: "Regression and classification on historical production data from a Colombian sugar mill: predicts tonnes of cane per hectare and sucrose content, and classifies plots into high / medium / low performance tiers, with explicit handling of data leakage.",
      es: "Regresión y clasificación sobre datos históricos de producción de un ingenio azucarero colombiano: predice toneladas de caña por hectárea y contenido de sacarosa, y clasifica las suertes en niveles alto / medio / bajo, con manejo explícito de fuga de datos.",
      stack: ["Python", "pandas", "scikit-learn", "Jupyter"],
      links: [{ en: "Code", es: "Código", url: gh("sjrengifo/sugar-industry-predictive-analytics") }],
    },
    {
      title: "Domora", year: 2026, cats: ["web"],
      team: { en: "Team", es: "Equipo" },
      course: { en: "Mobile development", es: "Desarrollo móvil" },
      en: "On-demand services marketplace in Flutter: clients publish a job, verified providers send quotes, clients compare them and hire — with photo uploads, maps, public provider profiles and role-based flows on a Supabase backend.",
      es: "Marketplace de servicios on-demand en Flutter: el cliente publica un trabajo, los proveedores verificados envían cotizaciones y el cliente compara y contrata — con carga de fotos, mapas, perfiles públicos de proveedores y flujos por rol sobre Supabase.",
      stack: ["Flutter", "Dart", "Supabase", "PostgreSQL"],
      links: [
        { en: "Code", es: "Código", url: gh("davidone007/domora") },
        { en: "Video", es: "Video", url: yt("WVu1ePMchL8") },
      ],
    },
    {
      title: "ZARU", year: 2026, cats: ["web"],
      team: { en: "Team · Scrum", es: "Equipo · Scrum" },
      course: { en: "IT Project Management", es: "Gerencia de Proyectos de TI" },
      en: "Multi-tenant SaaS for car-wash businesses: an admin panel per location to manage customers, vehicles, services and promotions, and a mobile web view where the customer follows their car's status in real time.",
      es: "SaaS multi-tenant para lavaderos de carros: un panel administrativo por sede para gestionar clientes, vehículos, servicios y promociones, y una vista web móvil donde el cliente sigue el estado de su carro en tiempo real.",
      stack: ["React", "Vite", "Express", "Supabase", "Realtime", "Vercel · Render"],
      links: [
        { en: "Code", es: "Código", url: gh("sjrengifo/zaru-ecosystem") },
        { en: "Live app", es: "App en vivo", url: "https://zaru-panel.vercel.app" },
      ],
    },
    {
      title: "Movi", year: 2026, cats: ["web", "data"],
      team: { en: "Team", es: "Equipo" },
      course: { en: "IT Operations · AIOps", es: "Operaciones de TI · AIOps" },
      en: "Telegram service-desk assistant for Cali's traffic management system. Gemini interprets free text, a decision tree and an impact × urgency matrix decide, and unresolved cases become iTop tickets automatically — the LLM never sets the priority.",
      es: "Asistente de mesa de servicio en Telegram para el sistema de gestión del tráfico de Cali. Gemini interpreta el texto libre, un árbol de decisión y una matriz impacto × urgencia deciden, y los casos sin resolver se convierten en tickets de iTop automáticamente — el LLM nunca fija la prioridad.",
      stack: ["Node.js", "Telegram", "Gemini", "iTop ITSM", "MySQL"],
      links: [{ en: "Code", es: "Código", url: gh("sjrengifo/movi-bot-menostrafico") }],
    },
  ];

  const LAB = [
    {
      title: "Beat It", status: { en: "Coming to the App Store", es: "Próximamente en App Store" }, progress: 85,
      tag: { en: "Hear 5 seconds. Name the hit.", es: "Escucha 5 segundos. Adivina el hit." },
      en: "Party game for guessing songs with friends on one phone: 2 to 12 players, music from Top Colombia, your artists, albums, genres or decades, and Easy (4 options) or Hard (search it yourself) modes — the faster you answer, the more points. Published by RENGI S.A.S.",
      es: "Juego de fiesta para adivinar canciones con amigos en un solo celular: de 2 a 12 jugadores, música de Top Colombia, tus artistas, álbumes, géneros o décadas, y modos Fácil (4 opciones) o Difícil (búscala tú) — entre más rápido, más puntos. Publicado por RENGI S.A.S.",
      stack: ["Flutter", "Riverpod", "Clean architecture", "Deezer API"],
      links: [
        { en: "Website ↗", es: "Sitio web ↗", url: "https://sjrengifo.github.io/beatit-site/" },
        { en: "Demo video ↗", es: "Video demo ↗", url: "https://sjrengifo.github.io/beatit-site/#demo" },
        { en: "RENGI S.A.S. ↗", es: "RENGI S.A.S. ↗", url: "https://rengisas.com" },
      ],
    },
    {
      title: "Naboris", status: { en: "Live pilot", es: "Piloto en vivo" }, progress: 70,
      tag: { en: "Cattle, weighed in seconds.", es: "Ganado pesado en segundos." },
      en: "Livestock identification and weighing for ranches: replaces hot-iron marks, paper notes and uncalibrated scales with a digital flow that auto-generates reports and sale invoices. First client: a ranch near Yopal, Casanare.",
      es: "Identificación y pesaje de ganado para fincas: reemplaza la marca con hierro, el papel y la báscula sin calibrar por un flujo digital que genera reportes y facturas de venta. Primer cliente: una finca cerca de Yopal, Casanare.",
      stack: ["NestJS", "Prisma", "PostgreSQL RLS", "Next.js 16"],
      links: [{ en: "Live ↗", es: "En vivo ↗", url: "https://naboris-web.vercel.app" }],
    },
    {
      title: "TapTab", status: { en: "Phase 1 done", es: "Fase 1 lista" }, progress: 45,
      tag: { en: "The school cafeteria, off paper.", es: "La cafetería escolar, sin cuaderno." },
      en: "Point of sale and student accounts for school cafeterias: fast checkout during recess, a proper ledger for parent-backed credit, and cash sessions with reconciliation — multi-tenant from day one.",
      es: "Punto de venta y cuentas estudiantiles para cafeterías escolares: cobro rápido en el recreo, un libro contable real para el fiado respaldado por los padres y cierres de caja con conciliación — multi-tenant desde el día uno.",
      stack: ["NestJS", "Next.js 15", "PostgreSQL", "Redis"],
    },
    {
      title: "PaLaUni", status: { en: "Phase 1 of 4", es: "Fase 1 de 4" }, progress: 25,
      tag: { en: "Carpooling to campus.", es: "Carpooling hacia la U." },
      en: "University carpooling for Cali: connects students who share the same route to campus, with verified sign-up and in-app payments.",
      es: "Carpooling universitario en Cali: conecta estudiantes que comparten trayecto hacia la universidad, con registro verificado y pagos dentro de la app.",
      stack: ["Flutter", "Kotlin · Spring Boot", "AWS", "Wompi"],
    },
  ];

  const I18N = {
    en: {
      "nav.work": "Work", "nav.lab": "Lab", "nav.about": "About",
      "hero.lede": "Software that talks to networks, <em>and networks that run software.</em>",
      "hero.ring": "SOFTWARE ENGINEERING ✦ TELEMATICS ENGINEERING ✦ UNIVERSIDAD ICESI ✦ ",
      "hero.m1k": "Studying", "hero.m1v": "Software Eng. + Telematics Eng.", "hero.m2k": "At", "hero.m3k": "Projects",
      "hero.scroll": "scroll ↓",
      "work.title": "Selected work",
      "work.note": "University projects, solo and with teammates. Pick a field to open its projects.",
      "work.back": "← Fields", "work.open": "Open", "work.projects": "projects",
      "lab.title": "In the lab",
      "lab.note": "Personal products I'm building, some under my software studio <a href=\"https://rengisas.com\" target=\"_blank\" rel=\"noopener\">RENGI S.A.S.</a> The code is private — but here's what they do.",
      "about.title": "About",
      "about.big": "I'm Samuel, a Colombian student pursuing a <em>double degree</em> in Software Engineering and Telematics Engineering at Universidad ICESI.",
      "about.p1": "On one side I build full-stack products — Spring Boot and NestJS backends, React and Flutter clients, cloud deployments. On the other, I configure the networks they run on: 5G cores, VLANs, IPv6, DNS, firewalls and IoT pipelines.",
      "about.p2": "I like the point where both meet: data leaving a sensor, crossing a network and becoming a decision on a screen. I also enjoy applied ML, from computer vision to NLP.",
      "foot.cta": "Let's build <em>something</em>",
      "foot.small": "Made in Cali.",
      "about.musicLabel": "Off the clock",
      "about.music": "One playlist <em>per semester.</em> The soundtrack behind every project above.",
      "about.musicCta": "Full profile on Spotify ↗", "about.shuffle": "tap to shuffle", "about.play": "Play on Spotify",
      all: "Everything", private: "Private", team: "Team", course: "Course",
    },
    es: {
      "nav.work": "Proyectos", "nav.lab": "Lab", "nav.about": "Sobre mí",
      "hero.lede": "Software que habla con redes, <em>y redes que corren software.</em>",
      "hero.ring": "INGENIERÍA DE SOFTWARE ✦ INGENIERÍA TELEMÁTICA ✦ UNIVERSIDAD ICESI ✦ ",
      "hero.m1k": "Estudio", "hero.m1v": "Ing. de Software + Ing. Telemática", "hero.m2k": "En", "hero.m3k": "Proyectos",
      "hero.scroll": "baja ↓",
      "work.title": "Proyectos",
      "work.note": "Proyectos universitarios, individuales y en equipo. Elige un área para ver sus proyectos.",
      "work.back": "← Áreas", "work.open": "Abrir", "work.projects": "proyectos",
      "lab.title": "En el lab",
      "lab.note": "Productos personales que estoy construyendo, algunos bajo mi estudio de software <a href=\"https://rengisas.com\" target=\"_blank\" rel=\"noopener\">RENGI S.A.S.</a> El código es privado — pero esto es lo que hacen.",
      "about.title": "Sobre mí",
      "about.big": "Soy Samuel, estudiante colombiano de <em>doble titulación</em> en Ingeniería de Software e Ingeniería Telemática en la Universidad ICESI.",
      "about.p1": "Por un lado construyo productos full-stack — backends en Spring Boot y NestJS, clientes en React y Flutter, despliegues en la nube. Por el otro, configuro las redes donde corren: cores 5G, VLANs, IPv6, DNS, firewalls y pipelines IoT.",
      "about.p2": "Me gusta el punto donde ambos se encuentran: un dato que sale de un sensor, cruza una red y se vuelve una decisión en una pantalla. También disfruto el ML aplicado, de visión por computador a NLP.",
      "foot.cta": "Construyamos <em>algo</em>",
      "foot.small": "Hecho en Cali.",
      "about.musicLabel": "Fuera del código",
      "about.music": "Una playlist <em>por semestre.</em> La banda sonora detrás de cada proyecto de arriba.",
      "about.musicCta": "Perfil completo en Spotify ↗", "about.shuffle": "toca para barajar", "about.play": "Escuchar en Spotify",
      all: "Todo", private: "Privado", team: "Equipo", course: "Curso",
    },
  };

  const TICKER = ["Spring Boot", "React", "TypeScript", "Flutter", "NestJS", "PostgreSQL", "MongoDB", "Docker", "AWS",
    "5G SA", "Open5GS", "MQTT", "IPv6", "nftables", "Ansible", "TensorFlow", "scikit-learn", "ZeroC Ice", "Grafana", "ESP32"];

  /* ================= STATE ================= */

  const root = document.documentElement;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } },
  };
  let lang = store.get("lang") || "en";
  let filter = null; // null = showing the field picker
  if (store.get("theme") === "dark") root.dataset.theme = "dark";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const t = (k) => I18N[lang][k] ?? k;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ================= RENDER ================= */

  const catName = (k) => (k === "all" ? t("all") : CATS[k][lang]);
  const inCat = (p, k) => k === "all" || p.cats.includes(k);

  function renderCats() {
    const keys = [...Object.keys(CATS), "all"];
    $(".cats").innerHTML = keys.map((k, i) => {
      const list = PROJECTS.filter((p) => inCat(p, k));
      return `
      <button class="cat${k === "all" ? " cat--all" : ""}" data-filter="${k}" style="--i:${i}">
        <span class="cat__top mono"><span>${String(i + 1).padStart(2, "0")}</span><span>${esc(t("work.open"))} →</span></span>
        <span class="cat__count">${String(list.length).padStart(2, "0")}</span>
        <span class="cat__name">${esc(catName(k))}</span>
        <span class="cat__info">${esc(CAT_INFO[k][lang])}</span>
        <span class="cat__list mono"><span>${list.map((p) => esc(p.title)).join(" · ")} · </span><span aria-hidden="true">${list.map((p) => esc(p.title)).join(" · ")} · </span></span>
      </button>`;
    }).join("");
  }

  function renderFilters() {
    const counts = { all: PROJECTS.length };
    PROJECTS.forEach((p) => p.cats.forEach((c) => (counts[c] = (counts[c] || 0) + 1)));
    const keys = [...Object.keys(CATS), "all"];
    $(".filters").innerHTML = `<button class="chip chip--back" data-back>${esc(t("work.back"))}</button>` + keys.map((k) => `
      <button class="chip" role="tab" data-filter="${k}" aria-selected="${k === filter}">
        ${esc(catName(k))}<sup>${counts[k] || 0}</sup>
      </button>`).join("");
  }

  function renderIndex() {
    const open = new Set($$(".row.is-open").map((r) => r.dataset.i));
    $(".index").innerHTML = PROJECTS.map((p, i) => {
      const n = String(i + 1).padStart(2, "0");
      const links = p.links.map((l) => l.url
        ? `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l[lang])} ↗</a>`
        : `<span>${esc(l[lang])}</span>`).join("");
      return `
      <li class="row${open.has(String(i)) ? " is-open" : ""}" data-i="${i}" data-cats="${p.cats.join(" ")}">
        <button class="row__head" aria-expanded="${open.has(String(i))}" aria-controls="p${i}">
          <span class="row__n">${n}</span>
          <span class="row__title">${esc(p.title)}</span>
          <span class="row__tags">${p.cats.map((c) => esc(CATS[c][lang])).join(" / ")}</span>
          <span class="row__year">${shotsOf(p).length ? `<i class="row__cam" title="Screenshots"></i>` : ""}${p.year}</span>
          <span class="row__plus" aria-hidden="true"></span>
        </button>
        <div class="row__body" id="p${i}"><div>
          <div class="row__detail">
            <p class="row__desc">${esc(p[lang])}</p>
            <div class="row__side">
              <p class="row__info">${esc(t("team"))} — <b>${esc(p.team[lang])}</b><br>${esc(t("course"))} — <b>${esc(p.course[lang])}</b></p>
              <ul class="pills">${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
              <div class="links">${links}</div>
            </div>
            ${shotsOf(p).length ? `<div class="shots" aria-label="Screenshots">${shotsOf(p).map((sh, k) => `
              <button class="shot" type="button" data-p="${i}" data-k="${k}">
                <img data-src="${sh.src}" alt="${esc(sh[lang])}">
                <span class="shot__cap mono">${String(k + 1).padStart(2, "0")} — ${esc(sh[lang])}</span>
              </button>`).join("")}</div>` : ""}
          </div>
        </div></div>
      </li>`;
    }).join("");
    $$(".row.is-open").forEach(loadShots);
    applyFilter(false);
  }

  function renderLab() {
    $(".lab__grid").innerHTML = LAB.map((p) => `
      <article class="card reveal">
        <div class="card__top"><span class="card__lock">● ${esc(t("private"))}</span><span>${esc(p.status[lang])}</span></div>
        <h3 class="card__title">${esc(p.title)}</h3>
        <p class="card__tag">${esc(p.tag[lang])}</p>
        <p class="card__desc">${esc(p[lang])}</p>
        <ul class="pills">${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        ${p.links ? `<div class="links">${p.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l[lang])}</a>`).join("")}</div>` : ""}
        <span class="card__bar" style="--p:${p.progress}%" aria-hidden="true"></span>
      </article>`).join("");
    observeReveals();
  }

  function renderTicker() {
    const items = TICKER.map((s) => `<span>${esc(s)}</span>`).join("");
    $(".ticker__track").innerHTML = items + items;
  }

  function applyFilter(animate = true) {
    $(".work").classList.toggle("is-browsing", !!filter);
    $$(".chip[data-filter]").forEach((c) => c.setAttribute("aria-selected", c.dataset.filter === filter));
    let shown = 0;
    $$(".row").forEach((row) => {
      const show = !!filter && (filter === "all" || row.dataset.cats.split(" ").includes(filter));
      row.classList.toggle("is-hidden", !show);
      if (!show) { row.classList.remove("is-open"); return; }
      row.style.setProperty("--d", `${Math.min(shown++, 10) * 45}ms`);
      if (animate) {
        row.classList.add("is-dim");
        requestAnimationFrame(() => requestAnimationFrame(() => row.classList.remove("is-dim")));
      }
    });
  }

  function choose(next) {
    filter = next;
    applyFilter();
    const target = filter ? $(".filters") : $(".work");
    const y = target.getBoundingClientRect().top + scrollY - 70;
    if (Math.abs(y - scrollY) > 40) scrollTo({ top: y, behavior: "smooth" });
  }

  function renderCrate() {
    $(".crate").innerHTML = PLAYLISTS.map((p, i) => `
      <a class="record" href="https://open.spotify.com/playlist/${p.id}" target="_blank" rel="noopener" style="--i:${i}" aria-label="${esc(t("about.play"))}: ${esc(p.term)} — ${esc(p.note)}">
        <span class="record__stage">
          <span class="record__disc" style="--cover:url(assets/music/${p.id}.jpg)" aria-hidden="true"></span>
          <span class="record__sleeve"><img src="assets/music/${p.id}.jpg" alt="" width="640" height="640" loading="lazy"></span>
        </span>
        <span class="record__meta">
          <span class="record__term">${esc(p.term)}</span>
          <span class="record__note">${esc(p.note)}</span>
          <span class="record__artists mono">${p.artists.map(esc).join(" · ")}</span>
        </span>
      </a>`).join("");
  }

  function loadShots(row) {
    $$("img[data-src]", row).forEach((img) => { img.src = img.dataset.src; img.removeAttribute("data-src"); });
  }

  // Lightbox for project screenshots.
  const box = document.createElement("div");
  box.className = "lightbox";
  box.hidden = true;
  box.innerHTML = `
    <figure class="lightbox__fig"><img alt=""><figcaption class="mono"></figcaption></figure>
    <button class="lightbox__btn lightbox__prev mono" type="button" aria-label="Previous">←</button>
    <button class="lightbox__btn lightbox__next mono" type="button" aria-label="Next">→</button>
    <button class="lightbox__btn lightbox__close mono" type="button" aria-label="Close">✕</button>`;
  document.body.append(box);
  let lb = null; // { list, k }
  function showShot() {
    const sh = lb.list[lb.k];
    $("img", box).src = sh.src;
    $("img", box).alt = sh[lang];
    $("figcaption", box).textContent = `${String(lb.k + 1).padStart(2, "0")} / ${String(lb.list.length).padStart(2, "0")} — ${sh[lang]}`;
    $$(".lightbox__prev, .lightbox__next", box).forEach((b) => (b.hidden = lb.list.length < 2));
  }
  function openShot(p, k) {
    lb = { list: shotsOf(PROJECTS[p]), k };
    showShot();
    box.hidden = false;
    requestAnimationFrame(() => box.classList.add("is-open"));
    document.body.style.overflow = "hidden";
    $(".lightbox__close", box).focus();
  }
  function closeShot() {
    box.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => (box.hidden = true), 300);
    lb = null;
  }
  const step = (d) => { lb.k = (lb.k + d + lb.list.length) % lb.list.length; showShot(); };
  box.addEventListener("click", (e) => {
    if (e.target.closest(".lightbox__prev")) step(-1);
    else if (e.target.closest(".lightbox__next")) step(1);
    else if (!e.target.closest(".lightbox__fig img")) closeShot();
  });
  addEventListener("keydown", (e) => {
    if (!lb) return;
    if (e.key === "Escape") closeShot();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  // Photo deck: the top photo slides off and goes to the back of the pile.
  function initDeck() {
    const deck = $(".deck");
    const cards = $$("img", deck);
    let order = cards.map((_, i) => i), timer, hover = false, visible = false;
    const paint = () => {
      order.forEach((c, pos) => (cards[c].dataset.pos = pos));
      $(".deck__n").textContent = String(order[0] + 1).padStart(2, "0");
    };
    const next = () => {
      const top = cards[order[0]];
      top.classList.add("is-leaving");
      setTimeout(() => {
        top.classList.remove("is-leaving");
        order.push(order.shift());
        paint();
      }, 380);
    };
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = () => { if (visible && !hover && !document.hidden) next(); };
    const restart = () => { clearInterval(timer); if (!reduced) timer = setInterval(tick, 4200); };
    deck.addEventListener("click", () => { next(); restart(); });
    deck.addEventListener("pointerenter", () => (hover = true));
    deck.addEventListener("pointerleave", () => (hover = false));
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(deck);
    paint();
    restart();
  }

  /* ================= I18N ================= */

  function setLang(next, animate) {
    lang = next;
    root.lang = lang;
    store.set("lang", lang);
    $$("[data-i18n]").forEach((el) => {
      const text = t(el.dataset.i18n);
      if (animate && el.classList.contains("scramble")) scramble(el, text);
      else el.textContent = text;
    });
    $$("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
    renderCats();
    renderFilters();
    renderIndex();
    renderLab();
    renderCrate();
  }

  /* ================= EFFECTS ================= */

  const GLYPHS = "01<>/{}[]#*+=~_";
  function scramble(el, finalText) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = finalText; return; }
    const start = performance.now(), dur = 700;
    cancelAnimationFrame(el._raf);
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const fixed = Math.floor(finalText.length * p);
      let out = finalText.slice(0, fixed);
      for (let i = fixed; i < finalText.length; i++) {
        out += finalText[i] === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      if (p < 1) el._raf = requestAnimationFrame(step);
    };
    el._raf = requestAnimationFrame(step);
  }

  let revealObserver;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach((el) => el.classList.add("is-in")); return; }
    revealObserver ??= new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        if (e.target.classList.contains("scramble")) scramble(e.target, t(e.target.dataset.i18n));
        revealObserver.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    $$(".reveal:not(.is-in), .scramble").forEach((el) => revealObserver.observe(el));
  }

  // Dot field: a grid of "nodes" that bends away from the pointer, like a signal passing through.
  function initField() {
    const canvas = $(".field");
    const ctx = canvas.getContext("2d");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, dpr, dots = [], mouse = { x: -9999, y: -9999 }, visible = true;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gap = w < 600 ? 22 : 28;
      dots = [];
      for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) dots.push({ x, y });
    }

    function frame(time) {
      if (visible) {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = getComputedStyle(root).getPropertyValue("--ink");
        const R = 150;
        for (const d of dots) {
          const dx = d.x - mouse.x, dy = d.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          let x = d.x, y = d.y, r = 0.9;
          if (dist < R) {
            const f = (1 - dist / R) ** 2;
            x += (dx / (dist || 1)) * f * 26; y += (dy / (dist || 1)) * f * 26;
            r += f * 2.2;
          }
          // a slow carrier wave so the field is never fully still
          const wave = Math.sin(d.x * 0.012 + time * 0.0012) * Math.cos(d.y * 0.01 - time * 0.0008);
          r += Math.max(0, wave) * 0.9;
          ctx.globalAlpha = 0.22 + Math.max(0, wave) * 0.25 + (dist < R ? 0.4 * (1 - dist / R) : 0);
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      if (!reduced) requestAnimationFrame(frame);
    }

    resize();
    addEventListener("resize", resize);
    $(".hero").addEventListener("pointermove", (e) => {
      const b = canvas.getBoundingClientRect();
      mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top;
    });
    $(".hero").addEventListener("pointerleave", () => (mouse = { x: -9999, y: -9999 }));
    new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(canvas);
    requestAnimationFrame(frame);
  }

  function initCursor() {
    if (matchMedia("(hover: none)").matches) return;
    const c = $(".cursor");
    let x = 0, y = 0, cx = 0, cy = 0;
    addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; c.classList.add("is-on"); });
    document.addEventListener("pointerleave", () => c.classList.remove("is-on"));
    document.addEventListener("pointerover", (e) => c.classList.toggle("is-big", !!e.target.closest("a, button, .portrait")));
    (function loop() {
      cx += (x - cx) * 0.22; cy += (y - cy) * 0.22;
      c.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    })();
  }

  // Hero name breathes in width with scroll.
  function initStretch() {
    const words = $$(".stretch");
    const update = () => {
      const p = Math.min(1, scrollY / (innerHeight * 0.8));
      words[0].style.setProperty("--w", 100 + p * 25);
      words[1].style.setProperty("--w", 100 - p * 38);
    };
    addEventListener("scroll", update, { passive: true });
    update();
    requestAnimationFrame(() => document.body.classList.add("is-ready"));
  }

  /* ================= EVENTS ================= */

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-back]")) { choose(null); return; }
    const shot = e.target.closest(".shot");
    if (shot) { openShot(+shot.dataset.p, +shot.dataset.k); return; }
    const pick = e.target.closest(".cat, .chip");
    if (pick) { choose(pick.dataset.filter); return; }
    const head = e.target.closest(".row__head");
    if (head) {
      const row = head.parentElement;
      const open = row.classList.toggle("is-open");
      head.setAttribute("aria-expanded", open);
      if (open) loadShots(row);
    }
  });

  $(".lang").addEventListener("click", () => setLang(lang === "en" ? "es" : "en", true));
  $(".invert").addEventListener("click", () => {
    const dark = root.dataset.theme !== "dark";
    if (dark) root.dataset.theme = "dark"; else delete root.dataset.theme;
    store.set("theme", dark ? "dark" : "light");
  });

  /* ================= BOOT ================= */

  $(".year").textContent = new Date().getFullYear();
  $(".count-all").textContent = PROJECTS.length + LAB.length;
  $$(".section-head, .about__body > *, .foot__cta, .cats").forEach((el) => el.classList.add("reveal"));
  renderTicker();
  setLang(lang, false);
  initField();
  initCursor();
  initStretch();
  initDeck();
})();
