import { cvData } from "@/lib/cv";

export interface CVChunk {
  id: string;
  section: string;
  category:
    | "profile"
    | "experience"
    | "education"
    | "certifications"
    | "skills"
    | "projects"
    | "languages"
    | "achievements"
    | "contact";
  title: string;
  verbatimText: string;
  keywords: string[];
  /** Formatted factual summary built solely from CV fields */
  answerText: string;
}

export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s.+/-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function buildKnowledgeBase(): CVChunk[] {
  const chunks: CVChunk[] = [];

  // 1. Perfil / Sobre mí
  chunks.push({
    id: "profile-summary",
    section: "Perfil / Sobre mí",
    category: "profile",
    title: cvData.personal.name,
    verbatimText: `${cvData.personal.name}. ${cvData.personal.summary} Ubicación: ${cvData.personal.location}.`,
    keywords: [
      "lucia",
      "gil",
      "nevado",
      "sobre",
      "perfil",
      "presentacion",
      "quien es",
      "resumen",
      "graduada",
      "marketing",
      "ultimo curso",
      "data science",
      "atencion al cliente",
      "venta",
      "trabajo en equipo",
      "base analitica",
      "resultados comerciales",
      "madrid",
    ],
    answerText: `${cvData.personal.summary} (Ubicación: ${cvData.personal.location}).`,
  });

  // 2. Contacto
  chunks.push({
    id: "contact-info",
    section: "Contacto",
    category: "contact",
    title: "Datos de contacto",
    verbatimText: `Madrid · Teléfono: ${cvData.personal.phone} · Email: ${cvData.personal.email} · LinkedIn: ${cvData.personal.linkedinDisplay}`,
    keywords: [
      "contacto",
      "contactar",
      "email",
      "correo",
      "mail",
      "gmail",
      "telefono",
      "movil",
      "numero",
      "llamar",
      "linkedin",
      "ubicacion",
      "ciudad",
      "donde vive",
      "madrid",
    ],
    answerText: `Los datos de contacto que figuran en su CV son: Email ${cvData.personal.email}, teléfono ${cvData.personal.phone}, LinkedIn (${cvData.personal.linkedinDisplay}) y ubicación en ${cvData.personal.location}.`,
  });

  // 3. Experiencia (chunk individual por empresa)
  for (const exp of cvData.experience) {
    const respJoined = exp.responsibilities.join("; ");
    chunks.push({
      id: `exp-${exp.id}`,
      section: `Experiencia · ${exp.company}`,
      category: "experience",
      title: `${exp.role} (${exp.period})`,
      verbatimText: `${exp.role} | ${exp.company} | ${exp.period}. Responsabilidades: ${respJoined}`,
      keywords: [
        "experiencia",
        "trabajo",
        "empleo",
        "practicas",
        "becaria",
        "empresa",
        "puesto",
        "cargo",
        "responsabilidades",
        normalizeText(exp.company),
        normalizeText(exp.role),
        normalizeText(exp.period),
        ...exp.responsibilities.map(normalizeText),
        ...exp.competencies.map(normalizeText),
      ],
      answerText: `En ${exp.company} (${exp.period}), desempeñó el puesto de «${exp.role}», con las siguientes funciones documentadas: ${exp.responsibilities.join("; ")}.`,
    });
  }

  // 4. Educación (individual + resumen)
  for (const edu of cvData.education) {
    chunks.push({
      id: `edu-${edu.id}`,
      section: "Educación",
      category: "education",
      title: `${edu.title} (${edu.institution})`,
      verbatimText: `${edu.title} — ${edu.institution} (${edu.period})`,
      keywords: [
        "educacion",
        "estudios",
        "formacion",
        "carrera",
        "universidad",
        "grado",
        "titulo",
        "academico",
        normalizeText(edu.title),
        normalizeText(edu.institution),
        normalizeText(edu.period),
      ],
      answerText: `${edu.title} en ${edu.institution} (${edu.period}).`,
    });
  }

  // 5. Certificados Profesionales
  chunks.push({
    id: "certifications",
    section: "Certificados Profesionales",
    category: "certifications",
    title: "Certificados Profesionales",
    verbatimText: cvData.certifications
      .map((c) => (c.institution ? `${c.title} (${c.institution})` : c.title))
      .join("; "),
    keywords: [
      "certificado",
      "certificados",
      "certificacion",
      "certificaciones",
      "curso",
      "cursos",
      "blockchain",
      "metaverso",
      "web 3.0",
      "web3",
      "microsoft",
      "office",
      "microsoft office",
      "esic",
    ],
    answerText: `En el CV figuran los siguientes certificados profesionales: ${cvData.certifications
      .map((c) => (c.institution ? `${c.title} (${c.institution})` : c.title))
      .join(" y ")}.`,
  });

  // 6. Habilidades
  const allSkillsVerbatim = [
    ...cvData.skills.verbatimList.technicalAndAnalytical,
    ...cvData.skills.verbatimList.commercialAndInterpersonal,
  ];
  chunks.push({
    id: "skills-general",
    section: "Habilidades",
    category: "skills",
    title: "Habilidades",
    verbatimText: allSkillsVerbatim.join(", "),
    keywords: [
      "habilidad",
      "habilidades",
      "skill",
      "skills",
      "competencia",
      "competencias",
      "herramienta",
      "herramientas",
      "tecnologia",
      "tecnologias",
      "software",
      "power bi",
      "powerbi",
      "excel",
      "excel avanzado",
      "kpi",
      "kpis",
      "gestion de kpis",
      "kpi analysis",
      "reporting",
      "informes",
      "elaboracion de informes",
      "palantir",
      "atencion al cliente",
      "venta",
      "ventas",
      "trabajo en equipo",
      "colaboracion",
      "orientacion a resultados",
      "analisis de datos",
      "data analysis",
      "adaptabilidad",
      "presentaciones",
      "investigacion de mercado",
      "investigacion comercial",
    ],
    answerText: `Las habilidades recogidas en su CV son: ${allSkillsVerbatim.join(", ")}.`,
  });

  // 7. Idiomas
  chunks.push({
    id: "languages",
    section: "Idiomas",
    category: "languages",
    title: "Idiomas",
    verbatimText: cvData.languages.map((l) => `${l.language}: ${l.level}`).join("; "),
    keywords: [
      "idioma",
      "idiomas",
      "lengua",
      "lenguas",
      "habla",
      "espanol",
      "castellano",
      "ingles",
      "b2",
      "nativo",
      "nivel de ingles",
    ],
    answerText: `En la sección de Idiomas figuran: ${cvData.languages
      .map((l) => `${l.language} (${l.level})`)
      .join(" y ")}.`,
  });

  // 8. Otros / Logros y Actividades
  for (const ach of cvData.othersAndAchievements) {
    chunks.push({
      id: `ach-${ach.id}`,
      section: "Otros / Logros y Actividades",
      category: "achievements",
      title: ach.title,
      verbatimText: ach.description,
      keywords: [
        "otros",
        "logros",
        "actividades",
        "aficiones",
        "deporte",
        "extraescolar",
        "estancia",
        "extranjero",
        normalizeText(ach.title),
        normalizeText(ach.description),
      ],
      answerText: ach.description,
    });
  }

  return chunks;
}
