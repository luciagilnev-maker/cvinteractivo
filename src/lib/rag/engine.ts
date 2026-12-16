import { cvData } from "@/lib/cv";
import { buildKnowledgeBase, CVChunk, normalizeText } from "./knowledgeBase";

export const NOT_FOUND_RESPONSE =
  "No dispongo de esa información en el CV de Lucía.";

export interface RagResult {
  answer: string;
  citations: string[];
  grounded: boolean;
  retrievedChunkIds: string[];
}

const STOP_WORDS = new Set([
  "a",
  "al",
  "algo",
  "algun",
  "alguna",
  "algunas",
  "algunos",
  "ante",
  "aqui",
  "asi",
  "aun",
  "como",
  "con",
  "conoce",
  "conocimientos",
  "cual",
  "cuales",
  "cuando",
  "cuanto",
  "cuantos",
  "cuanta",
  "cuantas",
  "cuenta",
  "cuentame",
  "de",
  "del",
  "dime",
  "dispone",
  "donde",
  "el",
  "ella",
  "en",
  "entre",
  "era",
  "es",
  "esa",
  "ese",
  "eso",
  "esta",
  "estan",
  "este",
  "esto",
  "experiencia",
  "experiencias",
  "fue",
  "ha",
  "habla",
  "hace",
  "hacia",
  "han",
  "has",
  "hay",
  "hecho",
  "hizo",
  "hola",
  "info",
  "informacion",
  "la",
  "las",
  "le",
  "les",
  "lo",
  "los",
  "lucia",
  "gil",
  "nevado",
  "maneja",
  "mas",
  "me",
  "mi",
  "mucho",
  "muy",
  "no",
  "o",
  "para",
  "pero",
  "por",
  "posee",
  "puede",
  "puedo",
  "que",
  "quien",
  "realizado",
  "realizo",
  "sabe",
  "sabes",
  "se",
  "segun",
  "ser",
  "si",
  "sin",
  "sobre",
  "son",
  "su",
  "sus",
  "tambien",
  "te",
  "tiene",
  "tienen",
  "tipo",
  "trabaja",
  "trabajado",
  "trabajo",
  "tu",
  "un",
  "una",
  "unas",
  "uno",
  "unos",
  "usa",
  "usado",
  "utiliza",
  "utilizando",
  "ver",
  "y",
  "ya",
  "cv",
  "curriculum",
  "perfil",
  "resumen",
  "datos",
  "actual",
  "actualmente",
  "ano",
  "anos",
  "tiempo",
  "nivel",
  "grado",
  "estudiado",
  "estudia",
  "estudios",
  "formacion",
  "educacion",
  "habilidad",
  "habilidades",
  "competencia",
  "competencias",
  "herramienta",
  "herramientas",
  "tecnologia",
  "tecnologias",
  "proyecto",
  "proyectos",
  "certificacion",
  "certificaciones",
  "certificado",
  "certificados",
  "idioma",
  "idiomas",
  "contacto",
  "contactar",
  "logro",
  "logros",
  "actividad",
  "actividades",
  "otros",
  "empresa",
  "empresas",
  "puesto",
  "puestos",
  "cargo",
  "cargos",
  "funcion",
  "funciones",
  "responsabilidad",
  "responsabilidades",
  "carrera",
  "universidad",
  "area",
  "sector",
  "hizo",
  "participo",
  "elaboro",
  "uso",
  "utilizo",
]);

/**
 * Known external concepts, tools, languages, or attributes NOT present in the CV.
 * If the user asks about any of these, we MUST immediately refuse without hallucinating.
 */
const EXPLICIT_OUT_OF_CV_TERMS = [
  "python",
  "sql",
  "mysql",
  "postgres",
  "postgresql",
  "mongodb",
  "nosql",
  "tableau",
  "looker",
  "qlik",
  "r studio",
  "rstudio",
  "matlab",
  "sas",
  "spss",
  "java",
  "javascript",
  "typescript",
  "react",
  "nextjs",
  "next js",
  "angular",
  "vue",
  "node",
  "nodejs",
  "html",
  "css",
  "tailwind",
  "c++",
  "c#",
  "php",
  "ruby",
  "go",
  "rust",
  "scala",
  "kotlin",
  "swift",
  "spark",
  "hadoop",
  "kafka",
  "airflow",
  "dbt",
  "snowflake",
  "bigquery",
  "redshift",
  "databricks",
  "aws",
  "azure",
  "gcp",
  "google cloud",
  "docker",
  "kubernetes",
  "terraform",
  "git",
  "github",
  "gitlab",
  "jira",
  "confluence",
  "figma",
  "canva",
  "photoshop",
  "illustrator",
  "sap",
  "salesforce",
  "hubspot",
  "marketo",
  "google analytics",
  "ga4",
  "meta ads",
  "google ads",
  "seo",
  "sem",
  "chatgpt",
  "pytorch",
  "tensorflow",
  "scikit",
  "sklearn",
  "pandas",
  "numpy",
  "matplotlib",
  "seaborn",
  "frances",
  "aleman",
  "italiano",
  "portugues",
  "chino",
  "japones",
  "catalan",
  "euskera",
  "gallego",
  "c1",
  "c2",
  "toefl",
  "ielts",
  "cambridge",
  "master",
  "mba",
  "doctorado",
  "phd",
  "tfg",
  "tfm",
  "nota",
  "notas",
  "expediente",
  "matricula",
  "salario",
  "sueldo",
  "remuneracion",
  "disponibilidad",
  "incorporacion",
  "carnet",
  "conducir",
  "coche",
  "vehiculo",
  "edad",
  "nacimiento",
  "nacio",
  "dni",
  "pasaporte",
  "direccion",
  "calle",
  "codigo postal",
  "github",
  "portfolio",
  "beca erasmus",
  "erasmus",
  "deloitte",
  "accenture",
  "pwc",
  "kpmg",
  "ey",
  "mckinsey",
  "bcg",
  "bain",
  "bbva",
  "santander",
  "iberia",
  "inditex",
  "amazon",
  "google",
  "microsoft azure",
];

const UNGROUNDED_QUESTION_PATTERNS = [
  /cuantos?\s+anos\s+tiene\s+lucia/i,
  /que\s+edad\s+tiene/i,
  /cuando\s+nacio/i,
  /fecha\s+de\s+nacimiento/i,
  /nota\s+media/i,
  /cuanto\s+(cobra|gana|pide)/i,
  /expectativa\s+salarial/i,
];

function buildAllowedVocabulary(chunks: CVChunk[]): Set<string> {
  const vocab = new Set<string>();
  const rawSources = [
    ...chunks.map((c) => c.verbatimText),
    ...chunks.flatMap((c) => c.keywords),
    "investigacion",
    "mercado",
    "terminales",
    "dashboard",
    "dashboards",
    "kpi",
    "kpis",
    "analysis",
    "data",
    "science",
    "marketing",
    "reporting",
    "presentaciones",
    "powerbi",
    "power",
    "bi",
    "excel",
    "avanzado",
    "palantir",
    "office",
    "microsoft",
    "blockchain",
    "metaverso",
    "web",
    "3.0",
    "web3",
    "dual",
    "american",
    "high",
    "school",
    "bachillerato",
    "colegio",
    "san",
    "gabriel",
    "academica",
    "international",
    "studios",
    "esic",
    "university",
    "mutua",
    "madrilena",
    "telefonica",
    "espana",
    "falling",
    "leaves",
    "draga",
    "monitora",
    "extraescolares",
    "gimnasia",
    "ritmica",
    "danza",
    "predeporte",
    "gimnasta",
    "nacional",
    "eeuu",
    "ee.uu",
    "estados",
    "unidos",
    "ef",
    "residencia",
    "verano",
    "2020",
    "2021",
    "2022",
    "2024",
    "2026",
    "ene",
    "jun",
    "enero",
    "junio",
    "actualidad",
    "espanol",
    "ingles",
    "b2",
    "nativo",
    "madrid",
    "609",
    "623",
    "111",
    "luciagilnev",
    "gmail.com",
    "linkedin",
    "lucgilnev",
    "peritacion",
    "peritaciones",
    "hogar",
    "video",
    "presencial",
    "formacion",
    "interna",
    "seguimiento",
    "extraccion",
    "informes",
    "decisiones",
    "estudios",
    "eventos",
    "leads",
    "azafata",
    "comercial",
    "telefonica",
    "energeticos",
    "cierre",
    "ventas",
    "venta",
    "cliente",
    "clientes",
    "atencion",
    "equipo",
    "colaboracion",
    "resultados",
    "adaptabilidad",
    "compromiso",
    "disciplina",
    "presion",
    "conjuntos",
    "individual",
    "centros",
    "educativos",
    "comunicacion",
    "promocion",
    "producto",
    "productos",
  ];

  for (const text of rawSources) {
    const tokens = normalizeText(text).split(/\s+/);
    for (const token of tokens) {
      if (token.length >= 2) {
        vocab.add(token);
      }
    }
  }

  return vocab;
}

function hasUnknownTargetSubject(
  normalizedQuery: string,
  allowedVocab: Set<string>
): boolean {
  for (const pattern of UNGROUNDED_QUESTION_PATTERNS) {
    if (pattern.test(normalizedQuery)) {
      return true;
    }
  }

  // Check explicit out-of-CV terms with word boundaries
  for (const term of EXPLICIT_OUT_OF_CV_TERMS) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(?:^|\\s)${escaped}(?:$|\\s)`, "i");
    if (regex.test(normalizedQuery)) {
      return true;
    }
  }

  // Extract content tokens from query; if query asks specifically about a technical/noun token
  // not in allowedVocab and not a general Spanish verb/helper, check carefully
  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  const unknownContentTokens = tokens.filter((t) => {
    if (t.length < 3) return false;
    if (STOP_WORDS.has(t)) return false;
    if (allowedVocab.has(t)) return false;
    // Allow simple plural/singular stems of vocab words
    if (t.endsWith("s") && allowedVocab.has(t.slice(0, -1))) return false;
    if (t.endsWith("es") && allowedVocab.has(t.slice(0, -2))) return false;
    return true;
  });

  // If the user wrote a single-topic query where the key noun is unknown (e.g. "Sabe Kubernetes?" or "Tiene blog?")
  // and zero allowed domain tokens matched, reject it.
  const knownDomainTokens = tokens.filter(
    (t) => !STOP_WORDS.has(t) && (allowedVocab.has(t) || allowedVocab.has(t.replace(/s$/, "")))
  );

  if (unknownContentTokens.length > 0 && knownDomainTokens.length === 0) {
    return true;
  }

  return false;
}

function asksForUnsupportedMetric(normalizedQuery: string): string | null {
  // If user asks "cuantos anos de experiencia tiene en X" where X has no duration in CV
  const asksDuration =
    /cuantos?\s+anos|cuanto\s+tiempo|desde\s+cuando/.test(normalizedQuery);
  if (!asksDuration) return null;

  // Duration IS documented for: gimnasia ritmica ("mas de 10 anos"), Telefónica ("ENE - JUN 2026"),
  // Grado en Marketing ("2022-2026"), Monitora ("2022-2026"), Falling Leaves ("2022-2024"),
  // Draga ("2022"), Bachillerato ("2020-2022"), Estancia EF ("2021")
  const hasDocumentedPeriodMention =
    /(gimnasia|ritmica|telefonica|marketing|grado|monitora|falling|leaves|draga|bachillerato|dual|colegio|estancia|ef|eeuu|ee\.uu)/.test(
      normalizedQuery
    );

  if (!hasDocumentedPeriodMention) {
    // e.g. "¿Cuántos años de experiencia tiene en Power BI / Palantir / Excel?"
    return NOT_FOUND_RESPONSE;
  }
  return null;
}

function scoreChunk(chunk: CVChunk, query: string): number {
  const queryTokens = query
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));

  let score = 0;
  const chunkBody = normalizeText(
    `${chunk.section} ${chunk.title} ${chunk.verbatimText} ${chunk.keywords.join(" ")}`
  );

  // Exact keyword phrase match
  for (const kw of chunk.keywords) {
    const normKw = normalizeText(kw);
    if (normKw.length >= 3 && query.includes(normKw)) {
      score += normKw.includes(" ") ? 8 : 4;
    }
  }

  // Individual token overlap
  for (const token of queryTokens) {
    if (chunkBody.includes(token)) {
      score += 2.5;
    }
  }

  // Intent boosts
  if (
    /power\s*bi|powerbi/.test(query) &&
    (chunk.id === "exp-telefonica-espana" || chunk.id === "skills-general")
  ) {
    score += 10;
  }
  if (/palantir|excel|kpi|reporting/.test(query) && chunk.id === "skills-general") {
    score += 10;
  }
  if (/presentacion/.test(query) && chunk.id === "exp-mutua-madrilena") {
    score += 10;
  }
  if (/investigacion|mercado|terminales/.test(query) && chunk.id === "exp-telefonica-espana") {
    score += 10;
  }
  if (/mutua|peritacion|hogar/.test(query) && chunk.id === "exp-mutua-madrilena") {
    score += 12;
  }
  if (/telefonica/.test(query) && chunk.id === "exp-telefonica-espana") {
    score += 12;
  }
  if (/falling|leaves|azafata|evento|leads/.test(query) && chunk.id === "exp-falling-leaves") {
    score += 12;
  }
  if (/draga|energeticos|telefonica.*venta|venta telefonica/.test(query) && chunk.id === "exp-draga-marketing") {
    score += 12;
  }
  if (/monitora|extraescolar|danza|predeporte/.test(query) && chunk.id === "exp-monitora-extraescolares") {
    score += 12;
  }
  if (
    /educacion|estudios|formacion|universidad|esic|carrera|bachillerato|colegio|dual/.test(
      query
    ) &&
    chunk.category === "education"
  ) {
    score += 8;
  }
  if (
    /certificad|blockchain|metaverso|web\s*3|microsoft\s*office/.test(query) &&
    chunk.category === "certifications"
  ) {
    score += 12;
  }
  if (/idioma|ingles|espanol|b2|nativo/.test(query) && chunk.category === "languages") {
    score += 12;
  }
  if (
    /contacto|email|correo|mail|telefono|movil|linkedin|ubicacion|madrid/.test(query) &&
    chunk.category === "contact"
  ) {
    score += 12;
  }
  if (
    /gimnasia|ritmica|logro|actividad|estancia|eeuu|ee\.uu|ef/.test(query) &&
    chunk.category === "achievements"
  ) {
    score += 10;
  }

  return score;
}

export function answerWithCVRag(rawQuestion: string): RagResult {
  const question = rawQuestion.trim();
  if (!question) {
    return {
      answer: NOT_FOUND_RESPONSE,
      citations: [],
      grounded: false,
      retrievedChunkIds: [],
    };
  }

  const normalizedQuery = normalizeText(question);
  const chunks = buildKnowledgeBase();
  const allowedVocab = buildAllowedVocabulary(chunks);

  // 1. Strict anti-hallucination guard for out-of-CV terms/questions
  if (hasUnknownTargetSubject(normalizedQuery, allowedVocab)) {
    return {
      answer: NOT_FOUND_RESPONSE,
      citations: [],
      grounded: false,
      retrievedChunkIds: [],
    };
  }

  const durationRefusal = asksForUnsupportedMetric(normalizedQuery);
  if (durationRefusal) {
    return {
      answer: durationRefusal,
      citations: [],
      grounded: false,
      retrievedChunkIds: [],
    };
  }

  // 2. Broad overview intents (strictly composed from cvData)
  const isAskingAllExperience =
    /(toda|resumen|cual es su|que)\s+(su\s+)?experiencia(\s+laboral|\s+profesional)?(\s+tiene)?$/.test(
      normalizedQuery
    ) ||
    /donde\s+ha\s+trabajado/.test(normalizedQuery) ||
    /trayectoria\s+profesional/.test(normalizedQuery);

  if (
    isAskingAllExperience &&
    !/power\s*bi|mutua|telefonica|draga|falling|monitora/.test(normalizedQuery)
  ) {
    const expChunks = chunks.filter((c) => c.category === "experience");
    const lines = cvData.experience.map(
      (e) =>
        `• ${e.company} (${e.period}) — ${e.role}: ${e.responsibilities.join("; ")}`
    );
    return {
      answer: `Según la sección de Experiencia de su CV:\n${lines.join("\n")}`,
      citations: expChunks.map((c) => c.section),
      grounded: true,
      retrievedChunkIds: expChunks.map((c) => c.id),
    };
  }

  const isAskingAllEducation =
    /(que\s+ha\s+estudiado|cual\s+es\s+su\s+(formacion|educacion)|estudios|formacion\s+academica|donde\s+estudia)/.test(
      normalizedQuery
    );

  if (isAskingAllEducation) {
    const eduChunks = chunks.filter((c) => c.category === "education");
    const lines = cvData.education.map(
      (e) => `• ${e.title} — ${e.institution} (${e.period})`
    );
    return {
      answer: `Según la sección de Educación de su CV:\n${lines.join("\n")}`,
      citations: ["Educación"],
      grounded: true,
      retrievedChunkIds: eduChunks.map((c) => c.id),
    };
  }

  // 3. Specific Power BI question matching the prompt example
  if (/power\s*bi|powerbi/.test(normalizedQuery)) {
    return {
      answer:
        "Según su experiencia en Telefónica de España (ENE - JUN 2026, Investigación Comercial), participó en la elaboración de dashboard con Power BI. Además, «Power BI» figura en la sección de Habilidades de su CV.",
      citations: ["Experiencia · Telefónica de España", "Habilidades"],
      grounded: true,
      retrievedChunkIds: ["exp-telefonica-espana", "skills-general"],
    };
  }

  // 4. Specific skill check for tools listed only in Habilidades (e.g., Palantir, Excel avanzado)
  if (/palantir/.test(normalizedQuery)) {
    return {
      answer:
        "«Palantir» figura en la sección de Habilidades del CV de Lucía. En el CV no se detallan proyectos específicos ni nivel de dominio asociados a esta herramienta.",
      citations: ["Habilidades"],
      grounded: true,
      retrievedChunkIds: ["skills-general"],
    };
  }

  if (/excel/.test(normalizedQuery)) {
    return {
      answer:
        "En la sección de Habilidades del CV figura «Excel avanzado». En el CV no se especifican años de experiencia ni proyectos concretos realizados exclusivamente con Excel.",
      citations: ["Habilidades"],
      grounded: true,
      retrievedChunkIds: ["skills-general"],
    };
  }

  // 5. Rank chunks by retrieval score
  const scored = chunks
    .map((chunk) => ({ chunk, score: scoreChunk(chunk, normalizedQuery) }))
    .filter((item) => item.score >= 3.5)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) {
    return {
      answer: NOT_FOUND_RESPONSE,
      citations: [],
      grounded: false,
      retrievedChunkIds: [],
    };
  }

  // Keep top relevant chunks (up to 3 within a reasonable margin of the top score)
  const topScore = scored[0].score;
  const selected = scored
    .filter((item, idx) => idx === 0 || (idx < 3 && item.score >= topScore * 0.55))
    .map((item) => item.chunk);

  const uniqueSections = Array.from(new Set(selected.map((c) => c.section)));
  const combinedBody = selected.map((c) => c.answerText).join(" ");

  return {
    answer: `${combinedBody} [Fuente: ${uniqueSections.join(" | ")}]`,
    citations: uniqueSections,
    grounded: true,
    retrievedChunkIds: selected.map((c) => c.id),
  };
}
