import { Project } from '../models/project'; // Asegúrate que la ruta al modelo sea correcta

export const PROJECTS: Project[] = [
  {
    id: 'tracking-logistico',
    title: 'Tracking Logístico',
    description: 'Ecosistema Web y Móvil en tiempo real para gestión de flotas.',
    fullDescription: `
      Como Lead Full Stack & Mobile Developer, lideré la arquitectura y desarrollo de esta solución integral para una empresa de transporte. Fue un proyecto colaborativo donde trabajé junto a la diseñadora Romina Botana, quien estuvo a cargo del diseño visual y UX.
      
      El sistema conecta choferes y administradores en tiempo real, reemplazando reportes telefónicos y papeleo manual. Para la app móvil, priorizamos una interfaz minimalista y libre de distracciones, ideal para el uso en cabina, y coordinamos pruebas de campo para iterar sobre el feedback real.

      *Demo Disclaimer: El enlace proporcionado despliega una versión antigua (Legacy) con fines puramente demostrativos. La interfaz actual y las funcionalidades de producción vigentes son las que se reflejan en las capturas de la galería de imágenes.*
    `,
    tags: ['Angular', 'Ionic', 'Capacitor', 'Django REST', 'MySQL', 'Kotlin', 'Nginx'],
    image: 'assets/logitrack.png', 
    link: 'https://frontgestionviajes.vercel.app/#inicio', 
    gallery: [
      { src: 'assets/logitrack/admin.png', caption: 'Panel de Administración: Gestión de flota.' },
      { src: 'assets/logitrack/chofer.jfif', caption: 'App Móvil: Reporte de viajes.' }
    ],
    features: [
      'Arquitectura Híbrida & Deploy: Web (Admin) + App Android (Chofer) desplegada detrás de Nginx en PythonAnywhere/Vercel.',
      'Notificaciones Nativas (Kotlin): Alertas confiables de estados de viaje e infracciones superando los límites de batería de Android.',
      'Perfiles de Carga y Estabilidad: Restricciones por etapas y actualización de estados resistente a conexiones inestables en ruta (batching de GPS en LocalStorage).',
      'Liderazgo y Colaboración: Arquitectura técnica junto a Romina Botana (UI/UX), directivos, choferes y personal administrativo.'
    ]
  },
  {
    id: 'editor-histologico',
    title: 'Editor Histológico IA',
    description: 'Plataforma médica Human-in-the-Loop con IA y edición en canvas.',
    fullDescription: `
      Tesis de grado donde lideré un equipo de 3 personas en la arquitectura y comunicación del proyecto, coordinando reuniones con el director y pruebas de usabilidad con un especialista médico.
      
      La plataforma agiliza el diagnóstico patológico combinando un pipeline de Inteligencia Artificial (U-Net) que pre-detecta células benignas y malignas en imágenes de biopsias, con un editor gráfico tipo "Photoshop" que permite al médico corregir y refinar los contornos para futuro reentrenamiento del modelo.
    `,
    tags: ['Angular', 'Django', 'Python', 'TensorFlow', 'OpenCV', 'MySQL', 'Cloudinary'],
    image: 'assets/tesis.png',
    link: '#',
    gallery: [], // Agrega fotos si tienes
    features: [
      'Pipeline de IA: Detección inicial de células benignas y malignas con TensorFlow (U-Net), OpenCV y NumPy.',
      'Canvas Interactivo: Herramientas de dibujo (lápiz, goma) y renderizado optimizado de trazos para una UX fluida.',
      'Gestión de Estado: Sistema de Undo/Redo (Ctrl+Z) personalizado para facilitar el trabajo de usuarios no técnicos.',
      'Liderazgo de Equipo: Coordinación técnica y validación del flujo de anotación con un especialista médico.'
    ]
  },
  {
    id: 'musical-grimorio',
    title: 'Grimorio Musical',
    description: 'Análisis de datos y estadísticas musicales con Spotify API.',
    fullDescription: `
      Aplicación web y móvil orientada al análisis de hábitos musicales, integrada directamente con la API de Spotify. 
      
      El sistema cuenta con endpoints de backend desarrollados en Django para procesar datos, calcular estadísticas detalladas y generar visualizaciones interactivas de redes de artistas (radares e inferencias). Los usuarios pueden descubrir el "título" de su perfil musical, crear diferentes formatos de notas (análisis de instrumentos, recordatorios genéricos o para escuchar después) y utilizar un expansor de playlists para completar discografías de artistas pendientes. Finalmente, permite generar un "wrapped" con estadísticas musicales y uso de la aplicación, optimizado para ser compartido con amigos en redes sociales.
    `,
    tags: ['Angular', 'Ionic', 'Django', 'Capacitor', 'Spotify API'],
    image: 'assets/musical-grimorio.png',
    link: 'https://musical-grimorio-three.vercel.app/login', 
    gallery: [
      { src: 'assets/musical-grimorio/diario.png', caption: 'Diario: Creación de notas sobre la experiencia musical en diferentes formatos.' },
      { src: 'assets/musical-grimorio/expansor.png', caption: 'Expansor de playlist: Mira el mapa de la playlist y explora caminos para expandirla.' },
      { src: 'assets/musical-grimorio/arquetipos.jfif', caption: 'Arquetipos: Ejemplos de diferentes arquetipos musicales según las estadísticas y hábitos de la persona.' },
    ],
    features: [
      'Análisis de Datos: Cálculos estadísticos, inferencias de perfiles musicales y visualizaciones de grafos interactivos.',
      'Gestor de Notas: Herramienta para crear apuntes sobre instrumentos, análisis de canciones o listas de pendientes.',
      'Playlist Expander: Algoritmo que sugiere y agrupa canciones para terminar de explorar artistas pendientes.',
      'Social Sharing: Generación de un "wrapped" interactivo diseñado para ser compartido en redes sociales.',
      'API Integration: Conexión segura con Spotify y Google vía OAuth, respaldado por un backend en Django.'
    ]
  },
  {
    id: 'matesferba-ecommerce',
    title: 'MatesFerba E-commerce & Sync',
    description: 'Tienda en Tiendanube con backend de sincronización en tiempo real.',
    fullDescription: `
      Desarrollo integral de una tienda online para la venta de mates y accesorios en Tiendanube, personalizando el storefront desde cero con HTML y CSS para habilitar checkout autogestionado y actualización automática de stock, eliminando las consultas manuales por WhatsApp.
      
      Además, construí un backend independiente con Python (FastAPI) y MySQL utilizando webhooks nativos de Tiendanube para registrar transacciones y controlar el inventario en tiempo real, dejando la base de datos preparada para futuras integraciones de CRM y mensajería automatizada.
    `,
    tags: ['FastAPI', 'Python', 'MySQL', 'Webhooks', 'HTML/CSS', 'Tiendanube'],
    image: 'assets/matesferba.png', 
    link: '#', 
    gallery: [],
    features: [
      'Backend & Webhooks: Servicio en FastAPI y MySQL conectado a los webhooks nativos de Tiendanube para tracking en tiempo real.',
      'Storefront Personalizado: Reingeniería visual completa con HTML y CSS sobre las restricciones de la plataforma.',
      'Base Escalable: Estructura de datos lista para integración con bots de ventas y sistemas de CRM.'
    ]
  },
  {
    id: 'olavarria-4x4-automation', // Si preferís mantener el id 'chatbot-automation' por rutas/CSS, dejalo como estaba
    title: 'Olavarría 4x4 — Catálogo & Automatización',
    description: 'Galería web filtrable, chatbot WhatsApp y campañas automatizadas.',
    fullDescription: `
      Solución integral de digitalización y automatización comercial para una empresa de equipamiento 4x4.
      
      Rediseñé el catálogo estático en una galería web filtrable (sin checkout online, adaptada a un modelo a pedido frente a la inflación), rediseñé el flujo del chatbot en BotConversa con deep links y plantillas prellenadas, y automaticé campañas promocionales segmentadas con un solo clic. Además, entregué manuales de usuario y capacitación presencial al equipo de ventas.
    `,
    tags: ['React', 'Django', 'MySQL', 'BotConversa', 'Zapier', 'Google Sheets'],
    image: 'assets/botconversa.png',
    link: '#',
    gallery: [],
    features: [
      'Catálogo Web Dinámico: Galería filtrable desarrollada con React, Django y MySQL adaptada a ventas a pedido.',
      'Flujo Web-to-WhatsApp: Rediseño en BotConversa con deep links y plantillas para agilizar la atención de los vendedores.',
      'Campañas en un Clic: Automatización de promociones segmentadas por marca integrando Google Sheets, Zapier y BotConversa.',
      'Adopción y Capacitación: Manuales operativos y entrenamiento in-situ para personal no técnico.'
    ]
  },
  {
    id: 'roguelike-deckbuilder',
    title: 'Roguelike Deckbuilder',
    description: 'Juego de estrategia complejo en Unity.',
    fullDescription: `
      Prototipo de un videojuego de estrategia que mezcla mecánicas de construcción de mazos con combate automático.
      Me encargué del diseño de la arquitectura del juego, separando la lógica de las cartas de la representación visual.
    `,
    tags: ['Unity', 'C#', 'Game Design'],
    image: 'assets/tcg.png',
    link: '#',
    gallery: [],
    features: [
      'Game Loop: Sistema de rondas y resolución de combate automático.',
      'Arquitectura Modular: ScriptableObjects para la gestión de datos de cartas.',
      'IA Enemiga: Lógica de toma de decisiones básica para oponentes.'
    ]
  },
  {
    id: 'simulador-campus',
    title: 'Simulador Campus',
    description: 'Gemelo digital interactivo multijugador.',
    fullDescription: `
      Simulación 3D del campus universitario creada en Unity, con capacidad multijugador en tiempo real que permite a varios usuarios recorrer el mismo mundo simultáneamente.
      Mi rol principal fue el desarrollo de la Interfaz de Usuario (UI) y los sistemas de navegación inteligente.
      
      *Nota de instalación: El enlace descarga una Build de Windows en formato .rar. Al tratarse de un ejecutable académico sin firma digital, es posible que Windows o el navegador muestren advertencias de seguridad estándar. El archivo es seguro y debe ejecutarse omitiendo dichas alertas.*
    `,
    tags: ['Unity', '3D-Modeling', 'UI', 'C#', 'Multiplayer'],
    image: 'assets/campus.png',
    link: 'https://drive.google.com/file/d/15cWx8NzAKKgdZYXqe6u_AcUHEaWyno_L/view?usp=sharing',
    gallery: [],
    features: [
      'Multiplayer: Sincronización en red para compartir el entorno con otros usuarios.',
      'Pathfinding: Sistema de navegación NavMesh que respeta veredas y caminos.',
      'UI Contextual: Mapas dinámicos que cambian al entrar a edificios.',
      'Minimapa: Radar en tiempo real de la posición del usuario.'
    ]
  },
  {
    id: 'scripts-tools',
    title: 'Scripts & Tools',
    description: 'Automatización con Python.',
    fullDescription: `
      Colección de scripts desarrollados para automatizar tareas repetitivas y conectar servicios.
      Realicé herramientas para procesar datos de APIs de música y cine, y generar playlists automáticas.
    `,
    tags: ['Python', 'Spotify API', 'ETL'],
    image: 'assets/scripts.png',
    link: '#',
    gallery: [],
    features: [
      'ETL: Extracción, limpieza y carga de datos entre APIs.',
      'Scripting: Automatización de flujos de trabajo personales.',
      'Manejo de Datos: Parsing y normalización de información JSON.'
    ]
  },
];
