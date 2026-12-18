export interface StaffMember {
  name: string;
  role: string;
  email: string;
  group: string;
}

export const TEACHERS: StaffMember[] = [
  // Pre-Básica
  {
    name: "Pamela Ojeda",
    role: "Profesora Kínder A",
    email: "pamelaojeda@colegiomonteverde.cl",
    group: "Profesores Jefes Pre-Básica",
  },
  // Primer Ciclo Educación Básica
  {
    name: "Martín Salvador Gallegos Mella",
    role: "Profesor 1° Básico A",
    email: "martingallegos@colegiomonteverde.cl",
    group: "Primer Ciclo Educación Básica",
  },
  {
    name: "Verónica Salamanca Villablanca",
    role: "Profesora 1° Básico B",
    email: "veronicasalamanca@colegiomonteverde.cl",
    group: "Primer Ciclo Educación Básica",
  },
  {
    name: "Fabiola Reyes Catalán",
    role: "Profesora 2° Básico A",
    email: "fabiolareyes@colegiomonteverde.cl",
    group: "Primer Ciclo Educación Básica",
  },
  {
    name: "Fernanda Soto Escarate",
    role: "Profesora 2° Básico B",
    email: "fernandasoto@colegiomonteverde.cl",
    group: "Primer Ciclo Educación Básica",
  },
  {
    name: "Valeria Santander Ulloa",
    role: "Profesora 3° Básico A",
    email: "valeriasantander@colegiomonteverde.cl",
    group: "Primer Ciclo Educación Básica",
  },
  {
    name: "Bastián Muñoz Donoso",
    role: "Profesor 3° Básico B",
    email: "bastianmunoz@colegiomonteverde.cl",
    group: "Primer Ciclo Educación Básica",
  },
  {
    name: "Elizabeth Carolina Huenupe Candia",
    role: "Profesora 4° Básico A",
    email: "elizabethhuenupe@colegiomonteverde.cl",
    group: "Primer Ciclo Educación Básica",
  },
  {
    name: "Juana del Carmen Parejas Melgarejo",
    role: "Profesora 4° Básico B",
    email: "juanaparejas@colegiomonteverde.cl",
    group: "Primer Ciclo Educación Básica",
  },
  // Segundo Ciclo Educación Básica
  {
    name: "Kurt Gerd Schobitz Martin",
    role: "Profesor 5° Básico A",
    email: "kurtschobitz@colegiomonteverde.cl",
    group: "Segundo Ciclo Educación Básica",
  },
  {
    name: "Simón Hodges de Bittencourt",
    role: "Profesor 5° Básico B",
    email: "simonhodges@colegiomonteverde.cl",
    group: "Segundo Ciclo Educación Básica",
  },
  {
    name: "Jacqueline Retamales Saravia",
    role: "Profesora 6° Básico A",
    email: "jacquelineretamales@colegiomonteverde.cl",
    group: "Segundo Ciclo Educación Básica",
  },
  {
    name: "Evelyn Jiménez González",
    role: "Profesora 6° Básico B",
    email: "evelynjimenez@colegiomonteverde.cl",
    group: "Segundo Ciclo Educación Básica",
  },
  {
    name: "Evelyn Jiménez González",
    role: "Profesora 7° Básico A",
    email: "evelynjimenez@colegiomonteverde.cl",
    group: "Segundo Ciclo Educación Básica",
  },
  {
    name: "Carolina Alejandra Olivares González",
    role: "Profesora 7° Básico B",
    email: "carolinaolivares@colegiomonteverde.cl",
    group: "Segundo Ciclo Educación Básica",
  },
  {
    name: "Jacqueline Retamales Saravia",
    role: "Profesora 8° Básico A",
    email: "jacquelineretamales@colegiomonteverde.cl",
    group: "Segundo Ciclo Educación Básica",
  },
  {
    name: "Gonzalo Santander Ulloa",
    role: "Profesor 8° Básico B",
    email: "gonzalosantander@colegiomonteverde.cl",
    group: "Segundo Ciclo Educación Básica",
  },
  // Educación Media
  {
    name: "María José Terrazas Soto",
    role: "Profesora 1° Medio A",
    email: "mariaterrazas@colegiomonteverde.cl",
    group: "Educación Media",
  },
  {
    name: "Cinthia Emilia Muñoz Vega",
    role: "Profesora 1° Medio B",
    email: "cinthiamunoz@colegiomonteverde.cl",
    group: "Educación Media",
  },
  {
    name: "Yasna Natalia Acevedo Gaete",
    role: "Profesora 2° Medio A",
    email: "yasnaacevedo@colegiomonteverde.cl",
    group: "Educación Media",
  },
  {
    name: "Bárbara Monserrat Cañete Arce",
    role: "Profesora 2° Medio B",
    email: "barbaracanete@colegiomonteverde.cl",
    group: "Educación Media",
  },
  {
    name: "Paloma Rocío De Bartolo Landaeta",
    role: "Profesora 3° Medio A",
    email: "palomadebartolo@colegiomonteverde.cl",
    group: "Educación Media",
  },
  {
    name: "Felipe Muena Cortés",
    role: "Profesor 3° Medio B",
    email: "felipemuena@colegiomonteverde.cl",
    group: "Educación Media",
  },
  {
    name: "Pedro Esteban Pávez Muñoz",
    role: "Profesor 4° Medio A",
    email: "pedropavez@colegiomonteverde.cl",
    group: "Educación Media",
  },
  {
    name: "Fabiola Nicol Castillo Meza",
    role: "Profesora 4° Medio",
    email: "fabiolacastillo@colegiomonteverde.cl",
    group: "Educación Media",
  },
  // Profesores sin Jefatura
  {
    name: "David Padilla Sotomayor",
    role: "Profesor de Música",
    email: "davidpadilla@colegiomonteverde.cl",
    group: "Profesores de Asignatura",
  },
  {
    name: "Viviana Andrea Barrenechea Bouchat",
    role: "Profesora de Matemáticas",
    email: "vivianabarrenechea@colegiomonteverde.cl",
    group: "Profesores de Asignatura",
  },
  {
    name: "Jonathan Bernard Henríquez Cifuentes",
    role: "Profesor de Física",
    email: "jonathanhenriquez@colegiomonteverde.cl",
    group: "Profesores de Asignatura",
  },
  {
    name: "Yasna Natalia Acevedo Gaete",
    role: "Profesora de Química",
    email: "yasnaacevedo@colegiomonteverde.cl",
    group: "Profesores de Asignatura",
  },
  {
    name: "Óscar Enrique Pino Pinochet",
    role: "Profesor de Biología",
    email: "oscarpino@colegiomonteverde.cl",
    group: "Profesores de Asignatura",
  },
  {
    name: "María Elena Cáceres Ortiz",
    role: "Profesora de Religión",
    email: "mariacaceres@colegiomonteverde.cl",
    group: "Profesores de Asignatura",
  },
  {
    name: "Emil Agustín Rivero Madrid",
    role: "Profesor de Artes Visuales",
    email: "emilrivero@colegiomonteverde.cl",
    group: "Profesores de Asignatura",
  },
];

export const PSYCHOSOCIAL_INFO = {
  whatIs:
    "Es un equipo multidisciplinario compuesto por profesionales que apoyan a los estudiantes para resolver necesidades ligadas a su contexto social, socioeconómico, emocional, familiar o de salud, promoviendo su permanencia y bienestar escolar.",
  whoSupports:
    "Principalmente a los estudiantes del colegio y, cuando se requiere, también a sus familias.",
  howToAccess:
    "Puedes solicitar apoyo mediante entrevista con el profesor jefe, o bien acercándote a Secretaría para solicitar contacto confidencial directo con el equipo psicosocial (manteniendo actualizado tu número telefónico).",
};

export const PSYCHOSOCIAL_TEAM: StaffMember[] = [
  {
    name: "Adolfo Troncoso",
    role: "Psicopedagogo",
    email: "adolfotroncoso@colegiomonteverde.cl",
    group: "Equipo Psicosocial",
  },
  {
    name: "Marcela Mardones Mardones",
    role: "Encargada de Convivencia Escolar — Sede Caburga",
    email: "marcelamardones@colegiomonteverde.cl",
    group: "Equipo Psicosocial",
  },
  {
    name: "Alejandra Miranda Piraino",
    role: "Psicóloga · Encargada de Convivencia Escolar — Sede Tagua Tagua",
    email: "alejandramiranda@colegiomonteverde.cl",
    group: "Equipo Psicosocial",
  },
];

export const EDUCATION_ASSISTANTS: StaffMember[] = [
  // Administrativos
  {
    name: "Alejandra Cancino",
    role: "Secretaria — Sede Tagua Tagua",
    email: "alejandracancino@colegiomonteverde.cl",
    group: "Administrativos",
  },
  {
    name: "Karina Gisela López Gómez",
    role: "Secretaria — Sede Tagua Tagua",
    email: "karinalopez@colegiomonteverde.cl",
    group: "Administrativos",
  },
  {
    name: "Paula Camila del Carmen Rodríguez Montiel",
    role: "Secretaria / Inspectora — Sede Caburga",
    email: "paularodriguez@colegiomonteverde.cl",
    group: "Administrativos",
  },
  {
    name: "Nicole Vanessa Quinteros Videla",
    role: "Inspectora — Sede Tagua Tagua",
    email: "nicolequinteros@colegiomonteverde.cl",
    group: "Administrativos",
  },
  {
    name: "Adolfo Carlos Troncoso Bonysson",
    role: "Psicopedagogo",
    email: "adolfotroncoso@colegiomonteverde.cl",
    group: "Administrativos",
  },
  {
    name: "Daniela Nicole Pardo Díaz",
    role: "Bibliotecaria",
    email: "danielapardodiaz@colegiomonteverde.cl",
    group: "Administrativos",
  },
  // Técnicos en Párvulos
  {
    name: "Yoane Marilyn Concha Landaeta",
    role: "Técnico en Párvulos",
    email: "yoaneconchalandaeta@colegiomonteverde.cl",
    group: "Técnicos en Párvulos",
  },
  {
    name: "Agustina Rosa Encina Muñoz",
    role: "Técnico en Párvulos",
    email: "agustinaencina@colegiomonteverde.cl",
    group: "Técnicos en Párvulos",
  },
  {
    name: "Aida del Carmen Fuenzalida Palacios",
    role: "Técnico en Párvulos",
    email: "aidafuenzalidapalacios@colegiomonteverde.cl",
    group: "Técnicos en Párvulos",
  },
  {
    name: "Erica Cristina Pérez Duhalde",
    role: "Técnico en Párvulos",
    email: "ericaperezduhalde@colegiomonteverde.cl",
    group: "Técnicos en Párvulos",
  },
  // Inspectores
  {
    name: "Irene Francesca Jerez Montoya",
    role: "Inspectora",
    email: "irenejerez@colegiomonteverde.cl",
    group: "Inspectores",
  },
  {
    name: "Naldo Alonso Badillo Allende",
    role: "Inspector",
    email: "naldobadillo@colegiomonteverde.cl",
    group: "Inspectores",
  },
  {
    name: "Paula Lizana",
    role: "Inspectora",
    email: "paulalizana@colegiomonteverde.cl",
    group: "Inspectores",
  },
  // Auxiliares
  {
    name: "Lidia Isabel Antio Collinao",
    role: "Auxiliar",
    email: "lidiaantio@colegiomonteverde.cl",
    group: "Auxiliares",
  },
  {
    name: "Máximo Patricio González Gallardo",
    role: "Auxiliar",
    email: "maximogonzalez@colegiomonteverde.cl",
    group: "Auxiliares",
  },
  {
    name: "Patricio Ricardo Sáez Monardes",
    role: "Auxiliar",
    email: "patriciosaez@colegiomonteverde.cl",
    group: "Auxiliares",
  },
  {
    name: "Elizabeth Abarca Bustos",
    role: "Auxiliar",
    email: "elizabethabarca@colegiomonteverde.cl",
    group: "Auxiliares",
  },
];

export const COORDINATION_TEAM: StaffMember[] = [
  {
    name: "Verónica Salamanca Villablanca",
    role: "Profesora de Lenguaje y Comunicación · Coordinadora 1° Ciclo Básica (Kínder a 4° Básico)",
    email: "veronicasalamanca@colegiomonteverde.cl",
    group: "Coordinación de Ciclos",
  },
  {
    name: "Verónica Vega Toro",
    role: "Profesora de Lengua y Literatura · Coordinadora de Ciclo (5° Básico a 4° Medio)",
    email: "veronicavega@colegiomonteverde.cl",
    group: "Coordinación de Ciclos",
  },
];

export const PARENTS_CENTER_INFO = {
  title: "Centro General de Padres y Apoderados (CPA Monteverde)",
  description:
    "Los Centros de Padres y Apoderados son la organización que representa a las familias en la escuela. Su misión es abrir caminos para que participen activamente en la educación de sus hijos e hijas.",
  note: "La nómina actualizada de la directiva del periodo vigente y canales de contacto del CPA se publicarán aquí una vez confirmados por la directiva.",
};

export const STUDENT_CENTER_INFO = {
  title: "Centro de Alumnos — Representantes Estudiantiles",
  description:
    "Organización estudiantil que representa los intereses, inquietudes y proyectos de los estudiantes ante la Dirección y la comunidad del Colegio Monteverde.",
  note: "La nómina de la directiva estudiantil del año escolar vigente se publicará en este espacio una vez constituida.",
};
