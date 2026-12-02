import type { AccentColor } from '@/lib/navigation';

export const GDG_LINKTREE_URL = 'https://linktr.ee/GDG.SantaCruz';

export const TALK_META = {
  title: 'El nuevo estándar de la ingeniería: dirigir agentes de IA para crear software, investigación y negocio',
  shortTitle: 'El nuevo estándar de la ingeniería',
  event: 'Feria Expotech UEB 2026 · FCyT',
  date: 'Miércoles 2 de diciembre de 2026 · 17:00 hrs',
  venue: 'Auditorio de Artes · Universidad Evangélica Boliviana',
  community: 'Google Developer Group (GDG) Santa Cruz',
  workshops: [
    {
      label: 'Taller · Fundamentos de Software con IA',
      url: 'https://taller-fundamentos-software-ia.vercel.app/',
    },
    {
      label: 'Taller · Spec-Driven Development',
      url: 'https://taller-ttw-ia-empresas.vercel.app/',
    },
  ],
};

export const SPEAKER = {
  name: 'Kevin Brayan Gómez Rocha',
  headline: 'Arquitecto de Software · Mentor de Startups · Fundador Tecnológico',
  location: 'Santa Cruz de la Sierra, Bolivia',
  summary:
    'Más de 7 años construyendo software y dirigiendo equipos técnicos en producción. Hoy combino arquitectura, Spec-Driven Development y agentes de IA para crear productos reales y acompañar a la comunidad tecnológica.',
  ledger: [
    { value: '7+ años', label: 'en desarrollo de software', detail: 'Arquitectura, calidad, testing y entrega continua', accent: 'blue' as AccentColor },
    { value: '2 empresas', label: 'fundadas y dirigidas', detail: 'DevBro Solutions y Drinks on Chain', accent: 'green' as AccentColor },
    { value: '3 regiones', label: 'EE. UU., Europa y LATAM', detail: 'Plataformas web, cloud e IA en producción internacional', accent: 'yellow' as AccentColor },
    { value: 'GDG', label: 'organizador y speaker', detail: 'Google Developer Group Santa Cruz (+5 años en comunidad)', accent: 'red' as AccentColor },
    { value: 'CAINCO', label: 'mentor de startups', detail: 'Mentor del programa de startups de CAINCO en MVPs y escalabilidad', accent: 'blue' as AccentColor },
  ],
  contacts: [
    { label: 'Correo', value: 'brayankgr@gmail.com', href: 'mailto:brayankgr@gmail.com' },
    { label: 'WhatsApp', value: '(+591) 75020808', href: 'https://wa.me/59175020808' },
    { label: 'LinkedIn', value: 'linkedin.com/in/kevinbgr', href: 'https://www.linkedin.com/in/kevinbgr' },
    { label: 'Instagram', value: '@kevin_gomez_rocha', href: 'https://www.instagram.com/kevin_gomez_rocha' },
  ],
};

export interface UebPhoto {
  id: string;
  file: string;
  tag: string;
  caption: string;
}

export const UEB_PHOTOS: UebPhoto[] = [
  { id: '1', file: '1.jpeg', tag: 'Laboratorio UEB', caption: 'Taller práctico de tecnología en el laboratorio de cómputo UEB' },
  { id: '2', file: '2.jpeg', tag: 'Build with AI', caption: 'Reconocimiento UEB tras Build with AI junto al Ing. Carlos Balcázar' },
  { id: '3', file: '3.jpeg', tag: 'Robótica y Hackatones', caption: 'Apoyo técnico en laboratorio de electrónica y robótica UEB' },
  { id: '4', file: '4.jpeg', tag: 'Comunidad Estudiantil', caption: 'Entrega de certificados frente a la Facultad de Tecnología UEB' },
  { id: '5', file: '5.jpeg', tag: 'GDG Santa Cruz', caption: 'Capacitación en últimas tecnologías en aulas de la UEB' },
  { id: '6', file: '6.jpeg', tag: 'Coordinación Docente', caption: 'Reuniones de coordinación académica y capacitación con docentes UEB' },
  { id: '7', file: '7.jpeg', tag: 'Build with AI · UEB', caption: 'Estudiantes, docentes y comunidad GDG en jornada de IA' },
  { id: '8', file: '8.jpeg', tag: 'Auditorio UEB', caption: 'Auditorio lleno compartiendo tecnología de primera mano' },
];

export type KeynoteLayout =
  | 'cover'
  | 'speaker'
  | 'parental-full'
  | 'audience'
  | 'paradigm'
  | 'block-divider'
  | 'productivity-generic'
  | 'examples'
  | 'evolution'
  | 'frontier-press'
  | 'antigravity'
  | 'erp-benchmark'
  | 'obsolete'
  | 'versus-visual'
  | 'sdd-main'
  | 'other-methods'
  | 'manifesto'
  | 'block-divider-photo'
  | 'community'
  | 'ueb-gallery'
  | 'action-visual'
  | 'closing';

export interface KeynoteColumn {
  tag: string;
  title: string;
  body: string;
  accent?: AccentColor;
  icon?: string;
}

export interface KeynoteSlide {
  num: number;
  eyebrow: string;
  title: string;
  subtitle?: string;
  accent: AccentColor;
  layout: KeynoteLayout;
  visual?: 'productivity' | 'agentic' | 'architecture' | 'paradigm' | 'versus' | 'twoworlds' | 'ueb4';
  blockNumber?: string;
  columns?: KeynoteColumn[];
  quote?: string;
  footnote?: string;
}

export const SLIDES: KeynoteSlide[] = [
  {
    num: 1,
    eyebrow: 'GDG Santa Cruz × Feria Expotech UEB 2026',
    title: 'El nuevo estándar de la ingeniería',
    subtitle: 'Dirigir agentes de IA para crear software, investigación y negocio',
    accent: 'blue',
    layout: 'cover',
    quote: 'La IA dejó de ser un chat. Hoy es una fuerza de ejecución — siempre que sepas hacia dónde dirigirla.',
  },
  {
    num: 2,
    eyebrow: 'Quién soy · En casa en la UEB',
    title: 'Kevin Brayan Gómez Rocha',
    subtitle: 'Arquitecto de Software · Mentor de Startups · Organizador GDG Santa Cruz',
    accent: 'blue',
    layout: 'speaker',
  },
  {
    num: 3,
    eyebrow: 'Explicit Content',
    title: 'Parental Advisory · Explicit Content',
    accent: 'red',
    layout: 'parental-full',
  },
  {
    num: 4,
    eyebrow: 'Lectura de sala · Levanten la mano',
    title: '¿Quién está hoy en este auditorio?',
    subtitle: 'Dos perfiles en un mismo lugar. Hoy hablamos directo para ambos.',
    accent: 'green',
    layout: 'audience',
    visual: 'twoworlds',
    columns: [
      {
        tag: 'Grupo 01 · Developers',
        title: 'Sistemas y quienes programan',
        body: 'De escribir sintaxis a orquestar agentes, arquitectura, metodologías estructuradas y software profesional.',
        accent: 'blue',
      },
      {
        tag: 'Grupo 02 · No-Developers',
        title: 'Electrónica, Electromecánica, negocios y público general',
        body: 'Automatizar tareas reales, acelerar investigaciones con contexto fiel y prototipar ideas sin bloquearte por el código.',
        accent: 'green',
      },
    ],
  },
  {
    num: 5,
    eyebrow: 'Cambio de paradigma',
    title: '¿Quién siente que su trabajo o carrera peligra hoy?',
    subtitle: 'Respuesta honesta: sí peligra… si sigues trabajando como hace tres años.',
    accent: 'red',
    layout: 'paradigm',
    visual: 'paradigm',
    columns: [
      {
        tag: 'Ya transformado',
        title: 'Automatizado hoy',
        body: 'Código repetitivo (CRUDs/boilerplate), pruebas manuales básicas, traducción, redacción estándar y soporte nivel 1.',
        accent: 'red',
      },
      {
        tag: 'En transición acelerada',
        title: 'Cambiando ahora mismo',
        body: 'Análisis de datos y BI, primer filtro legal/financiero, atención comercial por agentes (WhatsApp/CRM) y diseño asistido.',
        accent: 'yellow',
      },
      {
        tag: 'Lo que sube de valor',
        title: 'El nuevo diferencial humano',
        body: 'Criterio de negocio, arquitectura de sistemas, verificación rigurosa, pensamiento crítico y dirección de agentes.',
        accent: 'green',
      },
    ],
  },

  // BLOQUE 1 · PRODUCTIVIDAD Y CONOCIMIENTO
  {
    num: 6,
    eyebrow: 'Bloque 1',
    blockNumber: '01',
    title: 'IA para productividad y conocimiento',
    subtitle: 'Lo que hoy cualquiera puede lograr — seas o no programador.',
    accent: 'blue',
    layout: 'block-divider',
    visual: 'productivity',
  },
  {
    num: 7,
    eyebrow: 'Bloque 1 · Productividad para todos',
    title: 'IA para productividad y conocimiento',
    subtitle: 'No necesitas ser programador para multiplicar tu velocidad de estudio, investigación y trabajo.',
    accent: 'blue',
    layout: 'productivity-generic',
    columns: [
      {
        tag: 'Automatización diaria',
        title: 'Delega tareas repetitivas',
        body: 'Resúmenes de reuniones, extracción de datos de PDFs o planillas, clasificación de mensajes y generación de reportes sin hacerlo a mano.',
        accent: 'blue',
        icon: 'auto',
      },
      {
        tag: 'Contexto persistente',
        title: 'Cuadernos cerrados con tus fuentes',
        body: 'Centraliza papers, libros, normativas, datasheets o apuntes en un solo espacio verificable para estudiar e investigar sin inventos.',
        accent: 'green',
        icon: 'notebook',
      },
      {
        tag: 'Razonamiento a medida',
        title: 'Elige la potencia según el reto',
        body: 'Desde modelos ultrarrápidos para tu rutina hasta modelos de razonamiento profundo para cruzar información y tomar mejores decisiones.',
        accent: 'yellow',
        icon: 'brain',
      },
    ],
  },
  {
    num: 8,
    eyebrow: 'Bloque 1 · Aplicado a la Expotech',
    title: 'Ejemplos reales que puedes aplicar mañana',
    subtitle: 'Productividad tangible para investigación, ingeniería y negocio.',
    accent: 'green',
    layout: 'examples',
    columns: [
      {
        tag: 'Ingeniería e Investigación',
        title: 'Analizar decenas de fuentes en horas',
        body: 'Carga 20 artículos, manuales o fichas técnicas de Sistemas, Electrónica o Electromecánica en un cuaderno de contexto para comparar datos, detectar contradicciones y preparar tu defensa.',
        accent: 'blue',
        icon: 'lab',
      },
      {
        tag: 'Proyectos con Intención de Negocio',
        title: 'De notas sueltas a operación',
        body: 'Automatiza seguimiento de clientes, actas de reuniones, análisis de costos y reportes semanales conectando IA con flujos automáticos.',
        accent: 'yellow',
        icon: 'biz',
      },
      {
        tag: 'Día a día profesional',
        title: 'Cero fricción documental',
        body: 'Convierte PDFs extensos, audios de clase o planillas desordenadas en planes claros, comparativas y checklists accionables en minutos.',
        accent: 'green',
        icon: 'doc',
      },
    ],
  },

  // BLOQUE 2 · LA ERA AGÉNTICA
  {
    num: 9,
    eyebrow: 'Bloque 2',
    blockNumber: '02',
    title: 'La Era Agéntica',
    subtitle: 'Antes escribías código línea por línea. Hoy diriges agentes autónomos.',
    accent: 'yellow',
    layout: 'block-divider',
    visual: 'agentic',
  },
  {
    num: 10,
    eyebrow: 'Bloque 2 · Evolución del trabajo con IA',
    title: 'De escribir prompts a dirigir sistemas agénticos',
    subtitle: 'Tres saltos generacionales en menos de tres años.',
    accent: 'yellow',
    layout: 'evolution',
    columns: [
      {
        tag: '2023 – 2024 · Fase 1',
        title: 'Prompting («Prompt Engineer»)',
        body: 'Chats aislados: pedías un texto o fragmento de código, copiabas, pegabas y corregías todo a mano.',
        accent: 'blue',
        icon: 'prompt',
      },
      {
        tag: '2025 · Fase 2',
        title: 'Looping y Vibe Coding',
        body: 'Agentes en bucle (loop) que prueban y corrigen solos. Rápidos para demos, pero frágiles cuando el sistema crece.',
        accent: 'yellow',
        icon: 'loop',
      },
      {
        tag: '2026 · Fase 3 (Hoy)',
        title: 'Era Agéntica Estructurada',
        body: 'Entornos agénticos trabajando con especificaciones, arquitectura, pruebas automatizadas y control real.',
        accent: 'green',
        icon: 'orchestra',
      },
    ],
  },
  {
    num: 11,
    eyebrow: 'Bloque 2 · Frontera científica 2026',
    title: 'Los modelos de frontera ya sobrepasaron el software',
    subtitle: 'Los modelos intermedios ya programan muy bien. La frontera 2026 compite en ciencia dura, matemáticas y hardware.',
    accent: 'red',
    layout: 'frontier-press',
    footnote: 'Nota de rigor: las formalizaciones en Lean sobre Problemas del Milenio atraviesan revisión por pares en la comunidad matemática (el Clay Institute mantiene los premios abiertos), pero confirman la magnitud histórica del salto.',
  },
  {
    num: 12,
    eyebrow: 'Bloque 2 · Ecosistema Google',
    title: 'Google Antigravity: el salto agéntico en ingeniería',
    subtitle: 'Un agente no solo sugiere líneas: lee tu arquitectura, planifica, ejecuta comandos, verifica en navegador e itera.',
    accent: 'blue',
    layout: 'antigravity',
    columns: [
      {
        tag: 'Contexto completo',
        title: 'Lee todo el proyecto, no un archivo suelto',
        body: 'Entiende specs, decisiones de diseño, dependencias y pruebas antes de tocar una sola línea.',
        accent: 'blue',
      },
      {
        tag: 'Ejecución y verificación',
        title: 'Prueba lo que construye',
        body: 'Corre compilación, tests unitarios y pruebas de extremo a extremo para confirmar que realmente funciona.',
        accent: 'green',
      },
      {
        tag: 'Más allá de una marca',
        title: 'El paradigma importa más que la moda',
        body: 'Hoy destacamos Google Antigravity, junto a pares como Claude Code, Codex u OpenCode. Las herramientas cambian; el método permanece.',
        accent: 'yellow',
      },
    ],
  },

  // BLOQUE 3 · SOFTWARE PROFESIONAL CON IA
  {
    num: 13,
    eyebrow: 'Bloque 3',
    blockNumber: '03',
    title: 'Software profesional con IA',
    subtitle: 'Arquitectura, fundamentos reales y metodologías que separan un prototipo de un producto en producción.',
    accent: 'green',
    layout: 'block-divider',
    visual: 'architecture',
  },
  {
    num: 14,
    eyebrow: 'Bloque 3 · Evidencia real de costo y tiempo',
    title: 'Caso real: construir un ERP antes vs. hoy',
    subtitle: 'Experiencia personal directa: el impacto real de combinar arquitectura sólida con desarrollo agéntico.',
    accent: 'green',
    layout: 'erp-benchmark',
  },
  {
    num: 15,
    eyebrow: 'Bloque 3 · Cambio definitivo en ingeniería',
    title: 'Si hoy no desarrollas con IA, ya quedaste obsoleto',
    subtitle: 'Pero la IA solo entrega software profesional cuando tú dominas las bases y sabes guiarla.',
    accent: 'red',
    layout: 'obsolete',
    columns: [
      {
        tag: 'Realidad #1 · Velocidad',
        title: 'El desarrollo 100% manual no compite',
        body: 'Los equipos modernos orquestan agentes para entregar en semanas lo que antes tomaba meses. Ignorar la IA te saca del mercado.',
        accent: 'red',
        icon: 'speed',
      },
      {
        tag: 'Realidad #2 · Ingeniería',
        title: 'Los fundamentos mandan más que nunca',
        body: 'Arquitectura, bases de datos, backend, frontend/UX, ciberseguridad y testing distinguen un producto serio de un prototipo descartable.',
        accent: 'green',
        icon: 'foundation',
      },
    ],
  },
  {
    num: 16,
    eyebrow: 'Bloque 3 · El efecto multiplicador',
    title: 'La IA amplifica tu nivel',
    subtitle: 'La herramienta es la misma. El resultado depende del criterio de quien la dirige.',
    accent: 'blue',
    layout: 'versus-visual',
    visual: 'versus',
  },
  {
    num: 17,
    eyebrow: 'Bloque 3 · Metodología en software',
    title: 'Trabajar con IA bajo metodologías estructuradas',
    subtitle: 'En 2026 ya no se improvisa con prompts sueltos: se dirige con marcos formales como Spec-Driven Development.',
    accent: 'green',
    layout: 'sdd-main',
  },
  {
    num: 18,
    eyebrow: 'Bloque 3 · Más allá del código',
    title: 'Metodologías estructuradas en cada disciplina',
    subtitle: 'El mismo principio —definir, simular y verificar— aplica a investigación, hardware y negocio.',
    accent: 'blue',
    layout: 'other-methods',
    columns: [
      {
        tag: 'Investigación y Ciencia',
        title: 'Deep Research + Verification Loops',
        body: 'Hipótesis clara → fuentes primarias en NotebookLM → validación formal o experimental → revisión crítica.',
        accent: 'blue',
        icon: 'science',
      },
      {
        tag: 'Electrónica y Hardware',
        title: 'Design · Simulate · Validate',
        body: 'Requisitos y datasheets → cálculo, esquemático y firmware asistido → simulación → pruebas físicas en banco.',
        accent: 'yellow',
        icon: 'chip',
      },
      {
        tag: 'Negocio y Startups',
        title: 'Discovery y Validación Rápida',
        body: 'Problema real del cliente → prototipo funcional en días → validación en mercado antes de invertir meses.',
        accent: 'red',
        icon: 'rocket',
      },
    ],
  },
  {
    num: 19,
    eyebrow: 'Rompiendo paradigmas',
    title: 'La base universitaria te hace profesional. La IA potencia ese criterio.',
    subtitle: 'No se trata de menospreciar la universidad —sus fundamentos son irremplazables—, sino de aceptar que en tecnología el avance es día a día.',
    accent: 'yellow',
    layout: 'manifesto',
    quote: 'La universidad construye tu base profesional; la actualización constante y la IA multiplican hasta dónde puedes llegar. No esperes a que cambie la malla curricular.',
  },

  // BLOQUE 4 · COMUNIDADES Y CIERRE
  {
    num: 20,
    eyebrow: 'Bloque 4',
    blockNumber: '04',
    title: '¿Dónde se aprende lo que pasa HOY?',
    subtitle: 'Donde la tecnología llega primero, mucho antes de entrar a un libro o a una malla curricular.',
    accent: 'red',
    layout: 'block-divider-photo',
    visual: 'ueb4',
  },
  {
    num: 21,
    eyebrow: 'Bloque 4 · GDG Santa Cruz',
    title: 'El conocimiento de primicia nace en las comunidades',
    subtitle: 'Más de 10 años impulsando tecnología en Santa Cruz desde GDG (+5 años en lo personal en universidades).',
    accent: 'blue',
    layout: 'community',
    columns: [
      {
        tag: '+10 años · GDG Santa Cruz',
        title: 'Comunidad viva en toda la ciudad',
        body: 'Conferencias, hackatones, Build with AI, talleres y mentorías abiertas en universidades de todo Santa Cruz.',
        accent: 'blue',
      },
      {
        tag: 'Caso real de primicia · MCP',
        title: 'Hablamos de MCP antes de que fuera tendencia',
        body: 'Cuando casi nadie en el medio sabía qué era MCP (Model Context Protocol), en nuestra comunidad ya organizamos conferencia y taller sobre MCP como protocolo — no solo cómo conectarse, sino cómo funciona por dentro.',
        accent: 'green',
      },
    ],
  },
  {
    num: 22,
    eyebrow: 'Historia real en esta universidad',
    title: 'Esto ya lo venimos construyendo aquí en la UEB',
    subtitle: 'Talleres en laboratorio, Build with AI, apoyo en robótica y hackatones, coordinación y capacitación docente.',
    accent: 'green',
    layout: 'ueb-gallery',
  },
  {
    num: 23,
    eyebrow: 'Tu siguiente paso desde mañana',
    title: '3 hábitos para no quedarte atrás',
    subtitle: 'Todo hoy se aprende haciendo. Empieza antes de que alguien más lo aplique en tu área.',
    accent: 'blue',
    layout: 'action-visual',
    columns: [
      {
        tag: '01 · Comunidad',
        title: 'Únete a GDG Santa Cruz',
        body: 'Asiste a charlas, hackatones y talleres donde llegan las primicias de la industria meses antes que a los libros.',
        accent: 'blue',
        icon: 'gdg',
      },
      {
        tag: '02 · Fuentes primarias',
        title: 'Sigue a quienes construyen la industria',
        body: 'En X (Twitter) y blogs oficiales de Google DeepMind, Anthropic y OpenAI. Sigue changelogs e ingenieros reales, filtra el humo.',
        accent: 'red',
        icon: 'sources',
      },
      {
        tag: '03 · Práctica real',
        title: 'Siéntate, abre la herramienta y hazlo',
        body: 'Toma tu tesis, tu proyecto de Expotech o tu trabajo diario y prueba hoy cómo la IA puede multiplicarlo.',
        accent: 'green',
        icon: 'build',
      },
    ],
  },
  {
    num: 24,
    eyebrow: 'Gracias UEB · Sigamos en contacto',
    title: 'Súmate a GDG Santa Cruz y llévate esta charla',
    subtitle: 'Escanea para unirte a la comunidad, acceder a esta presentación y explorar mis talleres anteriores.',
    accent: 'blue',
    layout: 'closing',
  },
];
