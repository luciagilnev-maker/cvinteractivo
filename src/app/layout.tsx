import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { cvData } from "@/lib/cv";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${cvData.personal.name} · ${cvData.personal.headline}`,
  description: cvData.personal.summary,
  keywords: [
    "Lucia Gil Nevado",
    "Data Science",
    "Marketing",
    "Business Analytics",
    "Power BI",
    "Telefónica",
    "Mutua Madrileña",
    "ESIC University",
    "CV Interactivo",
  ],
  authors: [{ name: cvData.personal.name }],
  openGraph: {
    title: `${cvData.personal.name} · ${cvData.personal.headline}`,
    description: cvData.personal.subheadline,
    type: "profile",
    locale: "es_ES",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: cvData.personal.name,
    jobTitle: cvData.personal.headline,
    description: cvData.personal.summary,
    email: `mailto:${cvData.personal.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: cvData.personal.location,
      addressCountry: "ES",
    },
    sameAs: [cvData.personal.linkedinUrl],
    alumniOf: cvData.education.map((edu) => ({
      "@type": "EducationalOrganization",
      name: edu.institution,
    })),
    knowsLanguage: cvData.languages.map((lang) => lang.language),
  };

  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('cv-theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (stored === 'dark' || (!stored && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen font-sans antialiased selection:bg-primary/20 selection:text-primary-700 dark:selection:text-primary-100">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
