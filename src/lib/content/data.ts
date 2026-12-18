import type {
  AdmissionStep,
  AnnouncementItem,
  BankAccountInfo,
  CalendarEvent,
  CampusLocation,
  CommunityPost,
  DirectorContact,
  FaqItem,
  InstitutionalDocument,
  NewsItem,
  SupplyListItem,
} from "./types";

export const SITE_INFO = {
  name: "Colegio Monteverde",
  foundation: "Fundación Educacional Monteverde",
  commune: "Peñalolén, Santiago",
  tagline:
    "Formando personas íntegras, reflexivas y comprometidas con su comunidad escolar.",
  description:
    "Colegio Monteverde de Peñalolén. Información oficial de Admisión y Matrículas, Circulares, Reglamentos y Protocolos, Sedes Tagua Tagua y Caburga, y acceso a FullCollege.",
  generalEmail: "colegios@colegiomonteverde.cl",
  tuitionEmail: "mensualidades@colegiomonteverde.cl",
  scholarshipsEmail: "postulacionesbecas@colegiomonteverde.cl",
  fullCollegeUrl: "https://www.fullcollege.cl/",
  instagramUrl: "https://www.instagram.com/colegiomonteverdeoficial/",
  instagramHandle: "@colegiomonteverdeoficial",
  scheduleSummary: "Lunes a Viernes · 08:00 a 12:30 hrs y 14:00 a 17:30 hrs",
};

export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: "ann-matriculas-2027",
    label: "Admisión",
    text: "Proceso de Matrículas 2027 disponible — Revisa documentación requerida y fechas clave",
    href: "/admision",
    variant: "urgent",
  },
  {
    id: "ann-fullcollege",
    label: "Plataforma",
    text: "Acceso directo para apoderados y estudiantes a FullCollege",
    href: SITE_INFO.fullCollegeUrl,
    external: true,
    variant: "info",
  },
  {
    id: "ann-gratuidad-2026",
    label: "Gratuidad",
    text: "Colegio Monteverde es establecimiento gratuito desde 2026 — Lee el comunicado oficial",
    href: "/noticias/comunicado-gratuidad-2026",
    variant: "urgent",
  },
  {
    id: "ann-protocolos",
    label: "Documentos",
    text: "Consulta los 18 Protocolos de Actuación y Reglamentos actualizados con buscador",
    href: "/documentos",
    variant: "event",
  },
  {
    id: "ann-cuenta-publica",
    label: "Transparencia",
    text: "Cuenta Pública correspondiente al año 2025 disponible para la comunidad",
    href: "/noticias/cuenta-publica-2025",
    variant: "event",
  },
];

export const CAMPUSES: CampusLocation[] = [
  {
    id: "sede-tagua-tagua",
    name: "Sede Tagua Tagua",
    subtitle: "Casa Central · Peñalolén",
    address: "Tagua Tagua #7575, Peñalolén, Santiago",
    schedule: "Lunes a Viernes: 08:00 – 12:30 hrs y 14:00 – 17:30 hrs",
    phones: [
      { label: "Central 1", display: "+56 2 2278 0758", href: "tel:+56222780758" },
      { label: "Central 2", display: "+56 2 2278 4051", href: "tel:+56222784051" },
      { label: "Central 3", display: "+56 2 2278 5796", href: "tel:+56222785796" },
      { label: "Móvil Sede", display: "+56 9 7757 7001", href: "tel:+56977577001" },
    ],
    mapEmbedUrl:
      "https://www.google.com/maps?q=Tagua+Tagua+7575,+Pe%C3%B1alol%C3%A9n,+Santiago,+Chile&output=embed",
  },
  {
    id: "sede-caburga",
    name: "Sede Caburga",
    subtitle: "Peñalolén · Atención Académica y Secretaría",
    address: "Caburga #1845, Peñalolén, Santiago",
    schedule: "Lunes a Viernes: 08:00 – 12:30 hrs y 14:00 – 17:30 hrs",
    phones: [
      { label: "Secretaría", display: "+56 2 2279 1511", href: "tel:+56222791511" },
      {
        label: "Subdirección Académica",
        display: "+56 2 6465 8901",
        href: "tel:+56264658901",
      },
      {
        label: "Coordinación",
        display: "+56 2 6465 8902",
        href: "tel:+56264658902",
      },
    ],
  },
];

export const BANK_ACCOUNT: BankAccountInfo = {
  bank: "Banco de Chile",
  accountType: "Cuenta Corriente",
  accountNumber: "8007871307",
  holder: "Fundación Educacional Monteverde",
  rut: "65.135.544-3",
  receiptEmail: "jaimesantander@colegiomonteverde.cl",
  receiptSubject: "Nombre, Apellido y Curso del Alumno(a)",
};

export const ADMISSION_STEPS: AdmissionStep[] = [
  {
    step: 1,
    title: "Postulación vía Sistema de Admisión Escolar (SAE)",
    description:
      "Las familias interesadas en ingresar a Colegio Monteverde deben postular dentro de las fechas oficiales del Ministerio de Educación.",
  },
  {
    step: 2,
    title: "Revisión de circular y antecedentes",
    description:
      "Descarga la Circular de Matrículas 2027 para conocer los horarios de atención por nivel y los documentos solicitados.",
  },
  {
    step: 3,
    title: "Entrega presencial de documentación",
    description:
      "Presenta los certificados y copias de cédula de identidad del estudiante y apoderado en el establecimiento según el calendario informado.",
  },
  {
    step: 4,
    title: "Formalización de matrícula y acceso a FullCollege",
    description:
      "Una vez validados los documentos, se formaliza la matrícula y se habilita la comunicación escolar a través de la plataforma FullCollege.",
  },
];

export const ADMISSION_DOCUMENTS_REQUIRED = [
  "Certificado de Alumno Prioritario 2027 (si corresponde).",
  "Certificado de Nacimiento del estudiante (para asignación o matrícula).",
  "Copia de la Cédula de Identidad del estudiante y del apoderado.",
  "Certificado Anual de Estudios 2026 o informe de últimas notas.",
  "Aporte Centro General de Padres ($15.000 en efectivo al momento de matricular, según circular vigente).",
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "news-matriculas-2027",
    slug: "matriculas-2027",
    title: "Circular Informativa — Proceso de Matrículas 2027",
    category: "Admisión",
    publishedAt: "2026-11-29",
    featured: true,
    summary:
      "Información oficial para estudiantes nuevos (SAE) y antiguos: documentación física requerida, horarios y enlace al instructivo completo.",
    content: [
      "Estimada Comunidad Educativa: ponemos a disposición de las familias la circular oficial con las indicaciones para el proceso de Matrículas 2027 en Colegio Monteverde.",
      "Para estudiantes nuevos asignados mediante el Sistema de Admisión Escolar (SAE), es indispensable presentar la documentación física completa el día correspondiente para agilizar la atención.",
      "Ante cualquier duda administrativa o sobre certificados de mensualidad, las familias pueden comunicarse con Secretaría o escribir a mensualidades@colegiomonteverde.cl.",
    ],
    highlights: [
      "Certificado Alumno Prioritario 2027 (si aplica)",
      "Certificado de Nacimiento y copias de Cédula de Identidad (estudiante y apoderado)",
      "Certificado Anual de Estudios 2026 o últimas notas",
      "Aporte Centro General de Padres: $15.000 en efectivo al momento de matricular",
    ],
    externalDocumentUrl:
      "https://drive.google.com/file/d/1BusiVRtrxC4DYipxrlSlcZce6dJdJP78/view?usp=sharing",
    externalDocumentLabel: "Descargar Circular de Matrículas 2027 (PDF)",
  },
  {
    id: "news-petitorio-2026",
    slug: "acta-resolucion-petitorio-estudiantes-2026",
    title: "Circular Informativa — Acta de Resolución al Petitorio de Estudiantes",
    category: "Circular",
    publishedAt: "2026-05-19",
    featured: true,
    summary:
      "Publicación oficial del acta de acuerdos y resolución frente al petitorio presentado por la comunidad estudiantil.",
    content: [
      "Informamos a padres, apoderados, estudiantes y funcionarios que se encuentra disponible el Acta de Resolución al Petitorio de Estudiantes correspondiente al primer semestre 2026.",
      "El documento detalla los compromisos institucionales, plazos de seguimiento y mesas de trabajo acordadas junto a los representantes estudiantiles.",
    ],
    highlights: [
      "Acuerdos de convivencia e infraestructura escolar",
      "Seguimiento conjunto entre Dirección y representantes estudiantiles",
    ],
  },
  {
    id: "news-gratuidad-2026",
    slug: "comunicado-gratuidad-2026",
    title: "Comunicado Importante — Información sobre Gratuidad 2026",
    category: "Circular",
    publishedAt: "2026-05-06",
    featured: true,
    summary:
      "Comunicado oficial de la Fundación Educacional Monteverde dirigido a padres y apoderados respecto al proceso de Gratuidad 2026.",
    content: [
      "Estimados padres y apoderados: compartimos el comunicado oficial sobre el estado y alcance de la Gratuidad para el periodo escolar 2026.",
      "Invitamos a las familias a revisar periódicamente los canales oficiales del colegio y mantener actualizados sus datos de contacto en FullCollege para recibir novedades oportunas.",
    ],
  },
  {
    id: "news-cuenta-publica-2025",
    slug: "cuenta-publica-2025",
    title: "Cuenta Pública correspondiente al año 2025",
    category: "Noticia",
    publishedAt: "2026-03-31",
    featured: false,
    summary:
      "Revisa la gestión integral 2025: resultados académicos, área psicosocial, convivencia escolar, gestión financiera y Centro General de Padres.",
    content: [
      "En cumplimiento con nuestro compromiso de transparencia con la comunidad educativa, publicamos la Cuenta Pública correspondiente al año escolar 2025.",
      "El informe reúne los avances del Área Académica, Convivencia Escolar, Área Psicosocial, Informe CAM 2025, Resultados Financieros y la cuenta del Centro General de Padres 2025–2026.",
    ],
    highlights: [
      "Resultados Académicos 2025",
      "Gestión del Área Psicosocial y Convivencia Escolar",
      "Informe CAM 2025 y Resultados Financieros",
      "Cuenta Centro General de Padres 2025–2026",
    ],
  },
  {
    id: "news-inicio-clases-2026",
    slug: "inicio-de-clases-2026",
    title: "Inicio de Clases 2026 — Horarios y Uniforme",
    category: "Noticia",
    publishedAt: "2026-02-12",
    featured: false,
    summary:
      "Información de retorno a clases en ambas sedes (Tagua Tagua y Caburga), horarios de la primera semana y uso de uniforme oficial.",
    content: [
      "Damos la bienvenida al año escolar 2026 en nuestras sedes Tagua Tagua y Caburga. El inicio de clases se fijó para el miércoles 25 de febrero.",
      "Durante los primeros días (hasta el 27 de febrero), los estudiantes contaron con horarios de adaptación: Jornada Mañana de 08:00 a 12:15 hrs, Jornada Tarde de 14:00 a 18:15 hrs y Kínder de 08:30 a 11:00 hrs.",
      "Se recuerda a toda la comunidad el uso de uniforme tradicional o buzo oficial del Colegio Monteverde.",
    ],
  },
  {
    id: "news-lista-utiles-2026",
    slug: "lista-de-utiles-2026",
    title: "Lista de Útiles Escolares y Plan Lector 2026",
    category: "Comunidad",
    publishedAt: "2026-01-13",
    featured: false,
    summary:
      "Listado oficial de materiales escolares y lecturas complementarias desde Kínder hasta 4° Medio.",
    content: [
      "Se encuentran publicadas las listas de útiles escolares y el Plan Lector 2026 para todos los niveles educativos, desde Kínder hasta 4° Medio.",
      "Recomendamos etiquetar todos los materiales y prendas del uniforme con el nombre y curso del estudiante para facilitar su resguardo.",
    ],
  },
];

export const DOCUMENTS: InstitutionalDocument[] = [
  {
    id: "doc-anexo-01",
    code: "Anexo I",
    title:
      "Protocolo de actuación frente a situaciones de maltrato, acoso escolar o violencia física o psicológica",
    category: "Protocolos",
    description:
      "Procedimientos de detección, contención, investigación y medidas formativas ante conflictos de violencia entre miembros de la comunidad.",
    url: "https://drive.google.com/file/d/1ol7UvnBwEe_1DEFpR9AL9oGjw-rNVKJV/view?usp=sharing",
    updatedYear: "2026",
    tags: ["convivencia", "bullying", "acoso", "maltrato", "violencia"],
  },
  {
    id: "doc-anexo-02",
    code: "Anexo II",
    title:
      "Protocolo de prevención y actuación frente a la detección de vulneración de derechos de los estudiantes",
    category: "Protocolos",
    description:
      "Resguardo de derechos de niños, niñas y adolescentes, derivación oportuna y coordinación con redes de protección.",
    url: "https://drive.google.com/file/d/1dMq8nyjeub8YNBS4gClFwOYSiwg7VjdG/view?usp=sharing",
    updatedYear: "2026",
    tags: ["derechos", "vulneración", "protección", "menores"],
  },
  {
    id: "doc-anexo-03",
    code: "Anexo III",
    title:
      "Protocolo frente a agresiones sexuales y hechos de connotación sexual que atenten contra la integridad",
    category: "Protocolos",
    description:
      "Acciones inmediatas de protección, deber de denuncia y acompañamiento psicosocial ante hechos de connotación sexual.",
    url: "https://drive.google.com/file/d/15DUZrw0hxAmodqSebzttIxJIy7CTsWYQ/view?usp=sharing",
    updatedYear: "2026",
    tags: ["integridad", "protección", "denuncia", "sexual"],
  },
  {
    id: "doc-anexo-04",
    code: "Anexo IV",
    title:
      "Protocolo de prevención y actuación para abordar situaciones relacionadas con drogas y alcohol",
    category: "Protocolos",
    description:
      "Prevención formativa, abordaje frente a porte o consumo y articulación con las familias y redes de apoyo.",
    url: "https://drive.google.com/file/d/1q17J7IOd_fu4LsYap9Va_RZsBmzChfYs/view?usp=sharing",
    updatedYear: "2026",
    tags: ["drogas", "alcohol", "prevención", "salud"],
  },
  {
    id: "doc-anexo-05",
    code: "Anexo V",
    title:
      "Protocolo de retención y apoyo a estudiantes padres, madres y embarazadas",
    category: "Protocolos",
    description:
      "Flexibilidad académica, resguardo de asistencia y acompañamiento para asegurar la continuidad escolar.",
    url: "https://drive.google.com/file/d/178Pvzh2ggbHoDwy-098HUzG-i1f3yVm_/view?usp=sharing",
    updatedYear: "2026",
    tags: ["embarazo", "maternidad", "paternidad", "retención", "apoyo"],
  },
  {
    id: "doc-anexo-06",
    code: "Anexo VI",
    title:
      "Protocolo de actuación frente a accidentes escolares de Enseñanza Básica y Media",
    category: "Protocolos",
    description:
      "Atención de primeros auxilios, aviso inmediato a apoderados y activación del Seguro Escolar estatal.",
    url: "https://drive.google.com/file/d/11BBpdicet-ZwmZHL7_TyagEWl4tyBhin/view?usp=sharing",
    updatedYear: "2026",
    tags: ["accidente", "seguro escolar", "primeros auxilios", "salud"],
  },
  {
    id: "doc-anexo-07",
    code: "Anexo VII",
    title: "Protocolo de salidas pedagógicas",
    category: "Protocolos",
    description:
      "Autorizaciones, requisitos de seguridad, supervisión docente y planificación de actividades fuera del establecimiento.",
    url: "https://drive.google.com/file/d/1RKMaN845qNR1BwrzkMpqJ05_3WyBvRIK/view?usp=sharing",
    updatedYear: "2026",
    tags: ["salidas", "pedagógicas", "excursiones", "autorización"],
  },
  {
    id: "doc-anexo-08",
    code: "Anexo VIII",
    title:
      "Protocolo para el reconocimiento de la identidad de género de niños, niñas y adolescentes trans",
    category: "Protocolos",
    description:
      "Lineamientos de respeto, acompañamiento y resguardo de la identidad de género en la comunidad educativa.",
    url: "https://drive.google.com/file/d/14XEtYoqLYzVh3Y_8TzSl_D2MVUh033Zd/view?usp=sharing",
    updatedYear: "2026",
    tags: ["identidad de género", "inclusión", "derechos", "circular 812"],
  },
  {
    id: "doc-anexo-09",
    code: "Anexo IX",
    title:
      "Protocolo de acción ante situaciones de desregulación emocional y conductual (DEC)",
    category: "Protocolos",
    description:
      "Estrategias de contención respetuosa, acompañamiento y comunicación con las familias ante episodios de desregulación.",
    url: "https://drive.google.com/file/d/1Gm_JwrHKZId5ac8Bm2Jh0CBaN8x86lOi/view?usp=sharing",
    updatedYear: "2026",
    tags: ["desregulación", "emocional", "conductual", "DEC", "párvulos"],
  },
  {
    id: "doc-anexo-10",
    code: "Anexo X",
    title:
      "Protocolo para situaciones de riesgo e intento suicida al interior del establecimiento",
    category: "Protocolos",
    description:
      "Detección de señales de alerta, primera respuesta y derivación urgente a red de salud mental.",
    url: "https://drive.google.com/file/d/1mXQ9PuQwRteT26xxtHg49_7uJojfupfK/view?usp=sharing",
    updatedYear: "2026",
    tags: ["salud mental", "prevención", "riesgo", "contención"],
  },
  {
    id: "doc-anexo-11",
    code: "Anexo XI",
    title:
      "Protocolo de actuación tras un intento suicida o situación de suicidio en la comunidad",
    category: "Protocolos",
    description:
      "Acciones de postvención, cuidado comunitario y apoyo psicosocial coordinado para estudiantes y familias.",
    url: "https://drive.google.com/file/d/18SUHiTQjGFb4Oz9TYAODmlAg8Dk-Yrr7/view?usp=sharing",
    updatedYear: "2026",
    tags: ["salud mental", "postvención", "apoyo psicosocial"],
  },
  {
    id: "doc-anexo-12",
    code: "Anexo XII",
    title: "Protocolo de intervención en crisis emocionales",
    category: "Protocolos",
    description:
      "Orientaciones para el manejo inicial y acompañamiento frente a crisis emocionales agudas en el colegio.",
    url: "https://drive.google.com/file/d/1beyd6mbuV4s5kWI3WbhRgTZla5acECvV/view?usp=sharing",
    updatedYear: "2026",
    tags: ["crisis", "emocional", "psicosocial", "bienestar"],
  },
  {
    id: "doc-anexo-13",
    code: "Anexo XIII",
    title: "Protocolo ante acusaciones contra docentes o asistentes de la educación",
    category: "Protocolos",
    description:
      "Debido proceso, medidas preventivas y resguardo de todos los involucrados frente a reclamos o denuncias.",
    url: "https://drive.google.com/file/d/107HRm7JX6iA_v7RE1a1wXQJTu9taJcQB/view?usp=sharing",
    updatedYear: "2026",
    tags: ["docentes", "asistentes", "debido proceso", "denuncia"],
  },
  {
    id: "doc-anexo-14",
    code: "Anexo XIV",
    title:
      "Protocolo de acción para estudiantes con Trastorno del Espectro Autista (TEA)",
    category: "Protocolos",
    description:
      "Adecuaciones de apoyo, acompañamiento integral y trabajo colaborativo con familias en el marco de la Ley TEA.",
    url: "https://drive.google.com/file/d/1Mw2gLvR1XRR75JF3ddcpj1FXd6IHaido/view?usp=sharing",
    updatedYear: "2026",
    tags: ["TEA", "autismo", "inclusión", "PIE", "ley tea"],
  },
  {
    id: "doc-anexo-15",
    code: "Anexo XV",
    title: "Protocolo Aula Segura (Ley 21.128)",
    category: "Protocolos",
    description:
      "Aplicación del procedimiento legal frente a hechos graves que afecten la convivencia y seguridad de la comunidad escolar.",
    url: "https://drive.google.com/file/d/1u0f3xLnAlEvcSlFa4TurhTOE6m0QAGff/view?usp=sharing",
    updatedYear: "2026",
    tags: ["aula segura", "ley 21128", "convivencia", "seguridad"],
  },
  {
    id: "doc-anexo-16",
    code: "Anexo XVI",
    title: "Regulación del uso de celular en aula (Versión base)",
    category: "Protocolos",
    description:
      "Normativa formativa sobre el uso responsable de dispositivos móviles durante la jornada y horas de clase.",
    url: "https://drive.google.com/file/d/1bIt8KBonlbZmAaH9xyf8lSrsPBVZ0qjU/view?usp=sharing",
    updatedYear: "2026",
    tags: ["celular", "tecnología", "aula", "regulación"],
  },
  {
    id: "doc-anexo-17",
    code: "Anexo XVII",
    title: "Regulación del uso de celular en aula — Actualización 2° Semestre",
    category: "Protocolos",
    description:
      "Actualización semestral de criterios y medidas pedagógicas para el uso de teléfonos móviles en sala.",
    url: "https://drive.google.com/file/d/1U7TOl0f0EVhqaEiGQLwJbVnWMDsbFsZD/view?usp=sharing",
    updatedYear: "2026",
    tags: ["celular", "aula", "segundo semestre", "normativa"],
  },
  {
    id: "doc-anexo-18",
    code: "Protocolo XVIII",
    title: "Protocolo de Prevención de Violencia Laboral 2026 (ISL)",
    category: "Protocolos",
    description:
      "Lineamientos de resguardo laboral y prevención de acoso o violencia en el trabajo bajo normativa vigente.",
    url: "https://drive.google.com/file/d/1I2biQvnHzr4eQKWOe7hx-w2u-47rpkbN/view?usp=sharing",
    updatedYear: "2026",
    tags: ["violencia laboral", "ISL", "funcionarios", "ley karin"],
  },
  {
    id: "doc-reglamento-interno",
    code: "RICE",
    title: "Reglamento Interno de Convivencia Escolar",
    category: "Reglamento Interno",
    description:
      "Marco normativo oficial que regula derechos, deberes, evaluación, convivencia y funcionamiento diario del establecimiento.",
    url: "https://web.colegiomonteverde.cl/",
    updatedYear: "2026",
    tags: ["reglamento", "convivencia", "normas", "RICE"],
  },
  {
    id: "doc-pei",
    code: "PEI",
    title: "Proyecto Educativo Institucional (PEI)",
    category: "Proyecto Educativo (PEI)",
    description:
      "Visión, misión, sellos educativos y principios formativos que guían el quehacer pedagógico del Colegio Monteverde.",
    url: "https://web.colegiomonteverde.cl/",
    updatedYear: "2026",
    tags: ["PEI", "misión", "visión", "sellos", "proyecto educativo"],
  },
  {
    id: "doc-planes",
    code: "Planes",
    title: "Planes Normativos Institucionales (Gestión, Inclusión, Seguridad PISE)",
    category: "Planes Institucionales",
    description:
      "Plan de Gestión de Convivencia, Plan de Apoyo a la Inclusión, Plan Integral de Seguridad Escolar y Formación Ciudadana.",
    url: "https://web.colegiomonteverde.cl/",
    updatedYear: "2026",
    tags: ["planes", "PISE", "inclusión", "formación ciudadana", "seguridad"],
  },
];

export const COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: "com-1",
    title: "Salidas Pedagógicas y Aprendizaje Activo",
    category: "Vida Escolar",
    date: "2026",
    excerpt:
      "Estudiantes de enseñanza básica y media participan en experiencias educativas fuera del aula que conectan ciencia, cultura y comunidad.",
    image: "/images/hero-campus.jpg",
    imageAlt: "Patio principal y fachada del Colegio Monteverde",
  },
  {
    id: "com-2",
    title: "Talleres, Lectura y Acompañamiento PAES",
    category: "Académico",
    date: "2026",
    excerpt:
      "Espacios formativos dedicados a potenciar habilidades académicas, vocacionales y socioemocionales durante todo el año escolar.",
    image: "/images/comunidad-aula.jpg",
    imageAlt: "Sala de clases luminosa con libros y ventanales",
  },
  {
    id: "com-3",
    title: "Deporte, Recreación y Convivencia",
    category: "Deportes",
    date: "2026",
    excerpt:
      "Actividades deportivas y encuentros escolares que fortalecen el trabajo en equipo, la vida saludable y el respeto mutuo.",
    image: "/images/sede-deportes.jpg",
    imageAlt: "Cancha deportiva y patio techado escolar",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-fullcollege",
    category: "Plataformas",
    question: "¿Cómo ingreso como apoderado a la plataforma FullCollege?",
    answer:
      "Puedes acceder directamente desde el botón FullCollege en la barra superior de esta web (fullcollege.cl). Si olvidaste tu clave o eres apoderado nuevo, solicítala en Secretaría o escribiendo a colegios@colegiomonteverde.cl indicando nombre y curso del estudiante.",
  },
  {
    id: "faq-horarios",
    category: "Funcionamiento",
    question: "¿Cuáles son los horarios de atención de Secretaría?",
    answer:
      "Atendemos de lunes a viernes de 08:00 a 12:30 hrs y de 14:00 a 17:30 hrs en nuestras sedes Tagua Tagua y Caburga. Sábados y domingos el establecimiento permanece cerrado.",
  },
  {
    id: "faq-uniforme",
    category: "Funcionamiento",
    question: "¿Cuál es el uniforme oficial del establecimiento?",
    answer:
      "Los estudiantes asisten con el uniforme tradicional o el buzo oficial del Colegio Monteverde. Recomendamos marcar todas las prendas y útiles con el nombre completo y curso del estudiante.",
  },
  {
    id: "faq-comprobante",
    category: "Pagos y Becas",
    question: "¿Dónde debo enviar el comprobante de pago de mensualidad?",
    answer:
      "Una vez realizada la transferencia a la Cuenta Corriente del Banco de Chile (N° 8007871307, Fundación Educacional Monteverde), debes enviar el comprobante a jaimesantander@colegiomonteverde.cl indicando en el asunto: Nombre, Apellido y Curso del Alumno(a). Para certificados escribe a mensualidades@colegiomonteverde.cl.",
  },
  {
    id: "faq-becas",
    category: "Pagos y Becas",
    question: "¿El Colegio Monteverde cuenta con Gratuidad?",
    answer:
      "Sí. Tras la aprobación oficial del Ministerio de Educación informada el 2 de mayo de 2026, Colegio Monteverde pasó a ser un establecimiento particular subvencionado gratuito, financiado exclusivamente con aportes del Estado. La cuenta corriente institucional permanece habilitada para regularizar saldos pendientes de años anteriores.",
  },
  {
    id: "faq-sae",
    category: "Admisión",
    question: "¿Cómo postulo a un estudiante nuevo para el próximo año?",
    answer:
      "La postulación se realiza a través del Sistema de Admisión Escolar (SAE) del Ministerio de Educación. Una vez asignada la vacante, debes presentar los documentos físicos detallados en nuestra sección Admisión y Matrículas 2027.",
  },
];

export const SCHOOL_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: "cal-1",
    month: "Febrero",
    dayLabel: "25 Feb",
    title: "Inicio de Clases — Ambas Sedes",
    description:
      "Retorno escolar en Sede Tagua Tagua y Sede Caburga.",
    category: "Académico",
  },
  {
    id: "cal-2",
    month: "Marzo",
    dayLabel: "31 Mar",
    title: "Cuenta Pública Institucional",
    description:
      "Presentación de resultados académicos, financieros, convivencia escolar y área psicosocial.",
    category: "Comunidad",
  },
  {
    id: "cal-3",
    month: "Junio",
    dayLabel: "22 Jun",
    title: "Inicio Vacaciones de Invierno",
    description:
      "Receso escolar de mitad de año según calendario oficial del Ministerio de Educación.",
    category: "Vacaciones",
  },
  {
    id: "cal-4",
    month: "Agosto",
    dayLabel: "Ago",
    title: "Periodo Principal de Postulación SAE",
    description:
      "Postulación online para familias nuevas interesadas en ingresar a Colegio Monteverde.",
    category: "Admisión",
  },
  {
    id: "cal-5",
    month: "Septiembre",
    dayLabel: "14–18 Sep",
    title: "Semana de Fiestas Patrias",
    description:
      "Actividades comunitarias de chilenidad y receso de Fiestas Patrias.",
    category: "Comunidad",
  },
  {
    id: "cal-6",
    month: "Diciembre",
    dayLabel: "Dic",
    title: "Cierre de Año Escolar y Matrículas 2027",
    description:
      "Proceso presencial de matrículas para estudiantes nuevos (SAE) y antiguos.",
    category: "Admisión",
  },
];

const UTILES_BASE_URL =
  "https://web.colegiomonteverde.cl/lista-de-utiles-2026-colegio-monteverde/";

export const SUPPLY_LISTS: SupplyListItem[] = [
  {
    id: "sup-kinder",
    grade: "Kínder",
    level: "Educación Parvularia",
    year: "2026",
    includesReadingPlan: false,
    url: UTILES_BASE_URL,
  },
  {
    id: "sup-1b",
    grade: "1° Básico",
    level: "Enseñanza Básica",
    year: "2026",
    includesReadingPlan: true,
    url: UTILES_BASE_URL,
  },
  {
    id: "sup-2b",
    grade: "2° Básico",
    level: "Enseñanza Básica",
    year: "2026",
    includesReadingPlan: true,
    url: UTILES_BASE_URL,
  },
  {
    id: "sup-3b",
    grade: "3° Básico",
    level: "Enseñanza Básica",
    year: "2026",
    includesReadingPlan: true,
    url: UTILES_BASE_URL,
  },
  {
    id: "sup-4b",
    grade: "4° Básico",
    level: "Enseñanza Básica",
    year: "2026",
    includesReadingPlan: true,
    url: UTILES_BASE_URL,
  },
  {
    id: "sup-5b",
    grade: "5° Básico",
    level: "Enseñanza Básica",
    year: "2026",
    includesReadingPlan: true,
    url: UTILES_BASE_URL,
  },
  {
    id: "sup-6b",
    grade: "6° Básico",
    level: "Enseñanza Básica",
    year: "2026",
    includesReadingPlan: true,
    url: UTILES_BASE_URL,
  },
  {
    id: "sup-7b",
    grade: "7° Básico",
    level: "Enseñanza Básica",
    year: "2026",
    includesReadingPlan: true,
    url: UTILES_BASE_URL,
  },
  {
    id: "sup-8b",
    grade: "8° Básico",
    level: "Enseñanza Básica",
    year: "2026",
    includesReadingPlan: true,
    url: UTILES_BASE_URL,
  },
  {
    id: "sup-1m",
    grade: "1° Medio",
    level: "Enseñanza Media",
    year: "2026",
    includesReadingPlan: true,
    url: UTILES_BASE_URL,
  },
  {
    id: "sup-2m",
    grade: "2° Medio",
    level: "Enseñanza Media",
    year: "2026",
    includesReadingPlan: true,
    url: UTILES_BASE_URL,
  },
  {
    id: "sup-3m",
    grade: "3° Medio",
    level: "Enseñanza Media",
    year: "2026",
    includesReadingPlan: true,
    url: UTILES_BASE_URL,
  },
  {
    id: "sup-4m",
    grade: "4° Medio",
    level: "Enseñanza Media",
    year: "2026",
    includesReadingPlan: true,
    url: UTILES_BASE_URL,
  },
];

export const DIRECTIVOS: DirectorContact[] = [
  {
    id: "dir-gladys",
    name: "Gladys Castillo Aravena",
    role: "Directora Académica",
    initials: "GC",
  },
  {
    id: "dir-luis",
    name: "Luis Ismael Mella Barrera",
    role: "Director Administrativo",
    initials: "LM",
  },
  {
    id: "dir-marcela-mella",
    name: "Marcela Mella Castillo",
    role: "Subdirectora Académica",
    initials: "MM",
    email: "marcelamella@colegiomonteverde.cl",
  },
  {
    id: "dir-jaime",
    name: "Jaime Santander Pereira",
    role: "Subdirector Administrativo",
    initials: "JS",
    email: "jaimesantander@colegiomonteverde.cl",
  },
  {
    id: "dir-marcela-maldonado",
    name: "Marcela Maldonado Contreras",
    role: "Jefa UTP",
    initials: "MM",
    email: "marcelamaldonado@colegiomonteverde.cl",
  },
  {
    id: "dir-oscar",
    name: "Óscar Cantillano Campos",
    role: "Inspector General",
    initials: "OC",
    email: "oscarcantillano@colegiomonteverde.cl",
  },
  {
    id: "dir-marcela-mardones",
    name: "Marcela Mardones Mardones",
    role: "Encargada Convivencia Escolar Sede Caburga",
    initials: "MM",
    email: "marcelamardones@colegiomonteverde.cl",
  },
];
