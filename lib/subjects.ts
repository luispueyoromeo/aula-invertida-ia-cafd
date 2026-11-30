export type Subject = {
  name: string;
  course: string;
  slug: string;
  professor: string;
  moduleSummary?: string;
};

export const subjects: Subject[] = [
  {
    name: "Deportes y Actividades Acuáticas",
    course: "1.º curso",
    slug: "actividades-acuaticas",
    professor: "Jaime Casterad Seral",
    moduleSummary: "Aprende a enseñar en el medio acuático y a analizar la técnica de nado con retos en piscina.",
  },
  {
    name: "Deportes Colectivos",
    course: "2.º curso",
    slug: "deportes-colectivos",
    professor: "Javier Álvarez Medina, Víctor Murillo Lorente y Luis Pueyo Romeo",
  },
  {
    name: "Deportes de Lucha y Adversario",
    course: "2.º curso",
    slug: "deportes-lucha-adversario",
    professor: "Profesorado responsable pendiente de confirmar",
  },
  {
    name: "Deportes Rítmico-Gimnásticos",
    course: "2.º curso",
    slug: "deportes-ritmico-gimnasticos",
    professor: "Profesorado responsable pendiente de confirmar",
  },
  {
    name: "Deportes en la Naturaleza",
    course: "2.º curso",
    slug: "deportes-naturaleza",
    professor: "Profesorado responsable pendiente de confirmar",
  },
  {
    name: "Entrenamiento en Distintas Etapas Evolutivas",
    course: "4.º curso",
    slug: "entrenamiento",
    professor: "Prof. Dr. Isaac López-Laval",
    moduleSummary: "Planificación y toma de decisiones adaptadas a cada etapa y persona.",
  },
  {
    name: "Actividades Físico-Deportivas en la Naturaleza",
    course: "4.º curso",
    slug: "actividades-fisico-deportivas-naturaleza",
    professor: "Profesorado responsable pendiente de confirmar",
  },
];

export function getSubjectBySlug(slug: string) {
  return subjects.find((subject) => subject.slug === slug);
}
