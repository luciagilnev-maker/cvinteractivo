export interface CVPersonal {
  name: string;
  headline: string;
  subheadline: string;
  summary: string;
  location: string;
  phone: string;
  email: string;
  linkedinUrl: string;
  linkedinDisplay: string;
  photoPath: string;
  cvPdfPath: string;
}

export interface CVExperience {
  id: string;
  company: string;
  role: string;
  period: string;
  isCurrent: boolean;
  category: string;
  responsibilities: string[];
  competencies: string[];
}

export interface CVEducation {
  id: string;
  title: string;
  institution: string;
  period: string;
  focus: string;
}

export interface CVCertification {
  id: string;
  title: string;
  institution: string | null;
}

export interface CVHighlightedSkill {
  id: string;
  name: string;
  cvLabel: string;
  group: string;
  cvSources: string[];
}

export interface CVProject {
  id: string;
  title: string;
  organization: string;
  area: string;
  period: string;
  description: string;
  documentedEvidence: string[];
  tags: string[];
}

export interface CVLanguage {
  language: string;
  level: string;
}

export interface CVAchievement {
  id: string;
  title: string;
  period: string;
  description: string;
}

export interface CVData {
  meta: {
    sourceDocument: string;
    strictTruthPolicy: string;
  };
  personal: CVPersonal;
  experience: CVExperience[];
  education: CVEducation[];
  certifications: CVCertification[];
  skills: {
    highlighted: CVHighlightedSkill[];
    verbatimList: {
      technicalAndAnalytical: string[];
      commercialAndInterpersonal: string[];
    };
  };
  projects: CVProject[];
  languages: CVLanguage[];
  othersAndAchievements: CVAchievement[];
}
