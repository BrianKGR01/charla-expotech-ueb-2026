import type { AccentColor } from '@/lib/navigation';

/**
 * URL editable en una sola línea: reemplaza con el Linktree exacto de GDG Santa Cruz cuando lo confirmes.
 */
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
  | 'parental'
  | 'audience'
  | 'danger'
  | 'productivity'
  | 'examples'
  | 'evolution'
  | 'frontier'
  | 'antigravity'
  | 'paradox'
  | 'methodologies'
  | 'manifesto'
  | 'community'
  | 'ueb-gallery'
  | 'action'
  | 'closing';

export interface KeynoteColumn {
  tag: string;
  title: string;
  body: string;
  accent?: AccentColor;
}

export interface KeynoteSlide {
  num: number;
  eyebrow: string;
  title: string;
  subtitle?: string;
  accent: AccentColor;
  layout: KeynoteLayout;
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
    eyebrow: 'Aviso antes de empezar',
    title: 'Verdades incómodas sin filtro',
    subtitle: 'Esta charla cuestiona prácticas cómodas y rutinas antiguas en ingeniería y tecnología.',
    accent: 'red',
    layout: 'parental',
    quote: 'Puede provocar ganas urgentes de actualizar lo que estás aprendiendo hoy — sin esperar a que cambie la malla curricular.',
  },
  {
    num: 4,
    eyebrow: 'Lectura de sala · Levanten la mano',
    title: '¿Quién está hoy en este auditorio?',
    subtitle: 'Dos paradigmas en un mismo lugar. Hoy hablamos directo para ambos.',
    accent: 'green',
    layout: 'audience',
    columns: [
      {
        tag: 'Grupo 01 · Developers',
        title: 'Sistemas y quienes programan',
        body: 'El salto de escribir sintaxis a orquestar agentes, arquitectura, Spec-Driven Development y software profesional.',
        accent: 'blue',
      },
      {
        tag: 'Grupo 02 · No-Developers',
        title: 'Electrónica, Electromecánica, negocios y público general',
        body: 'Automatizar tareas reales, acelerar investigaciones con cuadernos inteligentes y prototipar ideas sin bloquearte por el código.',
        accent: 'green',
      },
    ],
  },
  {
    num: 5,
    eyebrow: 'Gancho · Cambio de paradigma',
    title: '¿Quién siente que su trabajo o carrera peligra hoy?',
    subtitle: 'Respuesta honesta: sí peligra… si sigues trabajando como en 2022.',
    accent: 'red',
    layout: 'danger',
    columns: [
      {
        tag: 'Ya transformado',
        title: 'Automatizado hoy',
        body: 'Código repetitivo (CRUDs/boilerplate), pruebas manuales básicas, traducción corporativa, redacción estándar y soporte nivel 1.',
        accent: 'red',
      },
      {
        tag: 'En transición acelerada',
        title: 'Cambiando ahora mismo',
        body: 'Análisis de datos y BI, primer filtro legal/financiero, atención comercial con agentes (WhatsApp/CRM), revisión de papers y diseño asistido.',
        accent: 'yellow',
      },
      {
        tag: 'Lo que sube de valor',
        title: 'El nuevo diferencial humano',
        body: 'Criterio de negocio, arquitectura de sistemas, verificación rigurosa, pensamiento crítico y capacidad de dirigir agentes.',
        accent: 'green',
      },
    ],
  },
  {
    num: 6,
    eyebrow: 'Bloque 1 · Productividad para todos',
    title: 'Gemini y NotebookLM: tu multiplicador diario',
    subtitle: 'No necesitas ser programador para multiplicar tu velocidad de estudio, investigación y trabajo.',
    accent: 'blue',
    layout: 'productivity',
    columns: [
      {
        tag: 'Google Gemini',
        title: 'Modelos según la tarea + automatización',
        body: 'Elige modelos rápidos para el día a día o razonamiento profundo para análisis complejos. Guarda contextos reutilizables y automatiza resúmenes, extracción de datos y tareas repetitivas.',
        accent: 'blue',
      },
      {
        tag: 'Google NotebookLM',
        title: 'Cuadernos inteligentes con tus fuentes',
        body: 'Sube papers, libros, normativas, datasheets o avances de tu proyecto. Conserva contexto cerrado y verificable, genera guías, conexiones cruzadas y resúmenes de estudio sin inventos.',
        accent: 'green',
      },
    ],
    footnote: 'Otros aliados del ecosistema: Claude · ChatGPT · y n8n para perfiles técnicos que automatizan flujos entre APIs, correos, WhatsApp y bases de datos.',
  },
  {
    num: 7,
    eyebrow: 'Bloque 1 · Aplicado a la Expotech',
    title: '3 formas de usarlo desde mañana',
    subtitle: 'Productividad concreta para investigación, ingeniería y negocio.',
    accent: 'green',
    layout: 'examples',
    columns: [
      {
        tag: 'Ingeniería e Investigación',
        title: 'Estado del arte en horas',
        body: 'Carga 20 papers y datasheets de Sistemas, Electrónica o Electromecánica en NotebookLM para cruzar especificaciones, detectar brechas y preparar tu defensa.',
        accent: 'blue',
      },
      {
        tag: 'Proyectos con Intención de Negocio',
        title: 'De notas sueltas a operación',
        body: 'Automatiza clasificación de prospectos, actas de reuniones, análisis de costos y reportes semanales combinando Gemini con flujos en n8n.',
        accent: 'yellow',
      },
      {
        tag: 'Público General',
        title: 'Cero fricción documental',
        body: 'Convierte PDFs extensos, audios de clase o hojas de cálculo desordenadas en planes claros, comparativas y checklists accionables en minutos.',
        accent: 'green',
      },
    ],
  },
  {
    num: 8,
    eyebrow: 'Bloque 2 · La Era Agéntica',
    title: 'De escribir prompts a dirigir sistemas agénticos',
    subtitle: 'Tres saltos generacionales en apenas tres años.',
    accent: 'yellow',
    layout: 'evolution',
    columns: [
      {
        tag: '2023 – 2024 · Fase 1',
        title: 'Prompting («Prompt Engineer»)',
        body: 'Chats aislados: pedías un texto o fragmento de código, copiabas, pegabas y corregías todo a mano.',
        accent: 'blue',
      },
      {
        tag: '2025 · Fase 2',
        title: 'Looping y Vibe Coding',
        body: 'Agentes en bucle (loop) que prueban y corrigen solos. Impresionante para demos, pero frágil cuando el sistema crece.',
        accent: 'yellow',
      },
      {
        tag: '2026 · Fase 3 (Hoy)',
        title: 'Era Agéntica Estructurada',
        body: 'Entornos como Google Antigravity trabajando con especificaciones, arquitectura, pruebas automatizadas y control real.',
        accent: 'green',
      },
    ],
  },
  {
    num: 9,
    eyebrow: 'Bloque 2 · Frontera científica 2026',
    title: 'Los últimos modelos ya fueron más allá del software',
    subtitle: 'Los modelos intermedios ya programan muy bien. La carrera actual apunta a ciencia dura, matemáticas y hardware.',
    accent: 'blue',
    layout: 'frontier',
    columns: [
      {
        tag: 'Matemáticas · Problemas del Milenio',
        title: 'Navier–Stokes e Hipótesis de Riemann',
        body: 'En 2026 enjambres de agentes (OpenAI, sept. 2026) y flujos con Claude + Lean/Mathlib (nov. 2026) produjeron avances formalizados en computadora sobre ambos retos históricos, hoy bajo escrutinio académico.',
        accent: 'red',
      },
      {
        tag: 'Biología y Bioquímica',
        title: 'AlphaFold 3 y AlphaEvolve',
        body: 'Modelado de proteínas e interacciones moleculares y descubrimiento de nuevos algoritmos y materiales acelerando años de laboratorio.',
        accent: 'green',
      },
      {
        tag: 'Hardware, Física y Nanotecnología',
        title: 'Diseño de chips y simulación',
        body: 'Optimización de diseño físico de chips (AlphaChip), asistencia en circuitos/PCB y simulaciones físicas complejas.',
        accent: 'blue',
      },
    ],
    footnote: 'Nota de rigor: las formalizaciones en Lean sobre Problemas del Milenio están en revisión por pares ante la comunidad matemática (el Clay Institute mantiene los premios oficialmente abiertos), pero confirman la escala del salto.',
  },
  {
    num: 10,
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
        body: 'Corre compilación, tests unitarios y pruebas de extremo a extremo para confirmar que el sistema realmente funciona.',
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
  {
    num: 11,
    eyebrow: 'Bloque 3 · Software profesional con IA',
    title: 'Si hoy no desarrollas con IA, ya quedaste obsoleto',
    subtitle: 'Pero la IA solo logra software profesional cuando tú dominas las bases y sabes guiarla.',
    accent: 'red',
    layout: 'paradox',
    columns: [
      {
        tag: 'Realidad #1 · Velocidad',
        title: 'El desarrollo 100% manual no compite',
        body: 'Los equipos modernos orquestan agentes para entregar en días lo que antes tomaba meses. Ignorar la IA te saca del mercado.',
        accent: 'red',
      },
      {
        tag: 'Realidad #2 · Ingeniería',
        title: 'Los fundamentos mandan más que nunca',
        body: 'Arquitectura, bases de datos, backend, frontend/UX, ciberseguridad y testing son lo que distingue un producto profesional de un prototipo descartable.',
        accent: 'green',
      },
    ],
    quote: 'La IA amplifica tu nivel: si tienes arquitectura y criterio, multiplica calidad. Si improvisas, multiplica deuda técnica.',
  },
  {
    num: 12,
    eyebrow: 'Bloque 3 · Metodologías estructuradas',
    title: 'Spec-Driven Development — y estructura para cada disciplina',
    subtitle: 'En 2026 ya no se improvisa con prompts sueltos: se trabaja con metodologías formales.',
    accent: 'green',
    layout: 'methodologies',
    columns: [
      {
        tag: 'Investigación y Ciencia',
        title: 'Deep Research + Verification Loops',
        body: 'Hipótesis clara → fuentes primarias en NotebookLM → validación formal o experimental → revisión crítica.',
        accent: 'blue',
      },
      {
        tag: 'Electrónica y Hardware',
        title: 'Design · Simulate · Validate',
        body: 'Requisitos y datasheets → cálculo, esquemático y firmware asistido → simulación → pruebas físicas en banco.',
        accent: 'yellow',
      },
      {
        tag: 'Negocio y Startups',
        title: 'Discovery y Validación Rápida',
        body: 'Problema real del cliente → prototipo funcional en días → validación en mercado antes de invertir meses.',
        accent: 'red',
      },
    ],
  },
  {
    num: 13,
    eyebrow: 'Rompiendo paradigmas',
    title: 'La universidad te da la base. El ritmo actual te exige ir más allá.',
    subtitle: 'Sin menospreciar el estudio universitario —que es fundamental—, hoy aprendes una tecnología y mañana ya evolucionó.',
    accent: 'yellow',
    layout: 'manifesto',
    quote: 'Si esperas a que una malla curricular se actualice para aprender lo que exige la industria, vas a llegar años tarde.',
  },
  {
    num: 14,
    eyebrow: 'Bloque 4 · ¿Dónde se aprende lo que pasa HOY?',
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
    num: 15,
    eyebrow: 'Historia real en esta universidad',
    title: 'Esto ya lo venimos construyendo aquí en la UEB',
    subtitle: 'Talleres en laboratorio, Build with AI, apoyo en robótica y hackatones, coordinación y capacitación docente.',
    accent: 'green',
    layout: 'ueb-gallery',
  },
  {
    num: 16,
    eyebrow: 'Tu siguiente paso desde mañana',
    title: '3 hábitos para no quedarte atrás',
    subtitle: 'Todo hoy se aprende haciendo. Empieza antes de que alguien más lo aplique en tu área.',
    accent: 'blue',
    layout: 'action',
    columns: [
      {
        tag: '01 · Comunidad',
        title: 'Únete a GDG Santa Cruz',
        body: 'Asiste a charlas, hackatones y talleres donde llegan las primicias de la industria meses antes que a los libros.',
        accent: 'blue',
      },
      {
        tag: '02 · Fuentes primarias',
        title: 'Sigue a quienes construyen la industria',
        body: 'En X (Twitter) y blogs oficiales de Google DeepMind, Anthropic y OpenAI. Sigue changelogs e ingenieros reales, filtra el humo.',
        accent: 'red',
      },
      {
        tag: '03 · Práctica real',
        title: 'Siéntate, abre la herramienta y hazlo',
        body: 'Toma tu tesis, tu proyecto de Expotech o tu trabajo diario y prueba hoy cómo la IA puede multiplicarlo.',
        accent: 'green',
      },
    ],
  },
  {
    num: 17,
    eyebrow: 'Gracias UEB · Sigamos en contacto',
    title: 'Súmate a GDG Santa Cruz y llévate esta charla',
    subtitle: 'Escanea para unirte a la comunidad, acceder a esta presentación y explorar mis talleres anteriores.',
    accent: 'blue',
    layout: 'closing',
  },
];
