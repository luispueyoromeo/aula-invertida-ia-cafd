import Link from "next/link";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { SummaryCard } from "@/components/VisualBlocks";
import type { Subject } from "@/lib/subjects";

const seminars = [
  "Juegos y habilidades básicas en el agua.",
  "Programación de la enseñanza por niveles.",
  "Análisis de crol y espalda con vídeo subacuático.",
  "Medición de tiempos, brazadas y eficiencia de nado (SWOLF).",
];

const challenges = [
  "Calentamiento",
  "Iniciación y respiración",
  "Socorrismo y prevención",
  "Batida de crol",
  "Técnica de espalda",
  "Coordinación en braza",
  "Virajes",
  "Readaptación acuática",
  "Acondicionamiento en seco",
];

const phases = [
  {
    title: "Antes de clase",
    icon: "◷",
    tone: "blue",
    description: "Revisa en Moodle las guías y los protocolos. Prepara tu hoja de registro y lleva las primeras ideas para los retos y las sesiones.",
  },
  {
    title: "Durante la sesión",
    icon: "≋",
    tone: "green",
    description: "Pon a prueba tus hipótesis, registra tiempos y brazadas y graba vídeo subacuático. Observa a tus compañeros y ayúdales a mejorar con preguntas.",
  },
  {
    title: "Después de clase",
    icon: "✓",
    tone: "amber",
    description: "Analiza los datos, contrasta los resultados con los materiales de la asignatura y sube tus memorias a Moodle.",
  },
] as const;

const evidence = [
  "Fichas de juegos acuáticos y de observación.",
  "Programación de 36 sesiones y ficha detallada de una sesión.",
  "Análisis de vídeo subacuático y hoja de cálculo con tiempos y SWOLF.",
  "Memorias de los retos, entrevista a un socorrista, plan de readaptación y dos sesiones de fuerza en seco.",
];

const teachingGuideUrl = "https://sia.unizar.es/doa/consultaPublica/look%5Bconpub%5DMostrarPubGuiaDocAs?_anoAcademico=2026&_codAsignatura=26302&entradaPublica=true&idiomaPais=es.ES";

export function AquaticActivitiesPage({ subject }: { subject: Subject }) {
  return (
    <div>
      <PageHeader
        eyebrow={subject.course}
        title={subject.name}
        description="Del juego en el agua al análisis de la técnica de nado. Prepara la teoría antes de clase y aprovecha la piscina para practicar, medir y observar."
      >
        <p className="border-t border-white/20 pt-4 text-base text-blue-50">
          <span className="font-semibold">Profesor responsable</span>{" "}
          {subject.professor}
        </p>
      </PageHeader>

      <Section title="Qué vas a trabajar" className="pb-0 md:pb-0">
        <div className="grid gap-5 lg:grid-cols-2">
          <Card>
            <h3 className="text-xl font-bold text-slate-900">4 seminarios</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-6 text-slate-700 marker:text-institutional-700">
              {seminars.map((topic) => <li key={topic}>{topic}</li>)}
            </ul>
          </Card>
          <Card>
            <h3 className="text-xl font-bold text-slate-900">9 retos prácticos</h3>
            <ul className="mt-3 grid list-disc gap-x-7 gap-y-2 pl-5 leading-6 text-slate-700 marker:text-institutional-700 sm:grid-cols-2">
              {challenges.map((topic) => <li key={topic}>{topic}</li>)}
            </ul>
          </Card>
        </div>
      </Section>

      <Section title="Cómo funciona el aula invertida" className="pb-0 md:pb-0">
        <div className="grid gap-5 lg:grid-cols-3">
          {phases.map((phase) => <SummaryCard key={phase.title} {...phase} />)}
        </div>
      </Section>

      <Section title="Uso de la IA" className="pb-0 md:pb-0">
        <Card>
          <p className="max-w-4xl leading-7 text-slate-700">
            Puedes usar IA para proponer variantes de juegos, organizar sesiones o revisar cálculos.
            Si la usas, indica qué herramienta has utilizado y para qué.
            Contrasta sus respuestas con los materiales de la asignatura y elabora tu propio análisis a partir de las mediciones.
          </p>
        </Card>
      </Section>

      <Section title="Qué vas a entregar" className="pb-0 md:pb-0">
        <Card>
          <ul className="list-disc space-y-2 pl-5 leading-7 text-slate-700 marker:text-institutional-700">
            {evidence.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </Card>
      </Section>

      <Section title="Seguimiento y cuestionario final">
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <h3 className="text-xl font-bold text-slate-900">Tu progreso en el módulo</h3>
            <p className="mt-2 leading-7 text-slate-700">Participa en piscina, reúne tus evidencias y reflexiona sobre lo aprendido.</p>
            <a href={teachingGuideUrl} className="mt-3 inline-block font-semibold text-institutional-800 underline underline-offset-4">
              Consultar los criterios de evaluación en la guía docente
            </a>
          </Card>
          <Card className="border-institutional-100 bg-institutional-50">
            <h3 className="text-xl font-bold text-slate-900">Cuestionario del proyecto</h3>
            <p className="mt-2 leading-7 text-slate-700">Al terminar, comparte tu valoración del aula invertida y del uso de la IA.</p>
            <Link
              href="/cuestionario-final"
              className="mt-4 inline-flex rounded-full bg-institutional-800 px-5 py-3 font-semibold text-white transition hover:bg-institutional-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-institutional-700"
            >
              Ir al cuestionario final
            </Link>
          </Card>
        </div>
      </Section>
    </div>
  );
}
