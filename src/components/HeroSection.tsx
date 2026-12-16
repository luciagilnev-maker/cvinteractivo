"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { cvData } from "@/lib/cv";

interface HeroSectionProps {
  onOpenAssistant: () => void;
}

export function HeroSection({ onOpenAssistant }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-slate-200/60 bg-grid-pattern dark:border-slate-800/60"
    >
      {/* Ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl dark:bg-primary/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-accent/10 blur-3xl dark:bg-accent/15"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-6 sm:pt-8 sm:pb-12 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                {cvData.personal.location}
              </span>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <span>ESIC University</span>
              <span className="text-slate-300 dark:text-slate-700">·</span>
              <span className="inline-flex items-center gap-1 text-accent-600 dark:text-accent">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                CV Verificado
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              {cvData.personal.name}
            </h1>

            <p className="mt-3 bg-gradient-to-r from-primary via-blue-500 to-accent bg-clip-text font-display text-xl font-semibold tracking-tight text-transparent sm:text-2xl">
              {cvData.personal.headline}
            </p>

            <p className="mt-4 max-w-2xl text-lg font-medium text-slate-700 sm:text-xl dark:text-slate-200">
              {cvData.personal.subheadline}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              {cvData.personal.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={cvData.personal.cvPdfPath}
                download="CV-Lucia-Gil-Nevado.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Descargar CV</span>
              </a>

              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:border-slate-700 dark:hover:bg-slate-800"
              >
                <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Contactar</span>
              </a>

              <a
                href={cvData.personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-accent/50 dark:hover:text-accent"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Right column: Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-slate-200/80 bg-white/85 p-6 shadow-glass backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/75 dark:shadow-glass-dark">
              <div className="mb-5 overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-950 dark:border-slate-800">
                <iframe
                  src="https://www.youtube.com/embed/kaRPZkFE4Sk"
                  title="Vídeo de presentación de Lucia Gil Nevado"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="aspect-video w-full"
                />
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="relative h-36 w-36 overflow-hidden rounded-full border-2 border-primary/20 bg-white p-1 shadow-md dark:border-accent/30">
                  <img
                    src={cvData.personal.photoPath}
                    alt={`Fotografía profesional de ${cvData.personal.name}`}
                    className="h-full w-full scale-[1.06] rounded-full object-cover"
                  />
                </div>

                <h2 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {cvData.personal.name}
                </h2>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {cvData.personal.location} · {cvData.personal.email}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Experiencia actual
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Mutua Madrileña
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Peritación de Hogar
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Etapa previa
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Telefónica de España
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    ENE - JUN 2026
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Formación
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    ESIC University
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Marketing & Data Science
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Idiomas
                  </p>
                  <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                    Español · Inglés
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Nativo · B2
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenAssistant}
                className="mt-4 flex w-full items-center justify-between rounded-2xl border border-primary/20 bg-primary/5 px-4 py-3 text-left transition-colors hover:bg-primary/10 dark:border-accent/25 dark:bg-accent/5 dark:hover:bg-accent/10"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 text-primary dark:text-accent" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      Asistente IA · Pregúntame sobre Lucía
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      RAG estricto con citas del CV oficial
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-primary dark:text-accent" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
