"use client";

import React from "react";
import { motion } from "framer-motion";
import { Building2, CheckCircle2, FolderKanban } from "lucide-react";
import { cvData } from "@/lib/cv";

export function ProjectsSection() {
  return (
    <section id="proyectos" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary dark:text-accent">
          <FolderKanban className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Proyectos destacados</span>
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Iniciativas documentadas en experiencia
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Cada proyecto refleja exclusivamente las actividades y herramientas
          recogidas en el CV de Lucía, sin métricas ni tecnologías inventadas.
        </p>
      </motion.div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {cvData.projects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white/85 p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-glass dark:border-slate-800/80 dark:bg-slate-900/75 dark:hover:border-accent/40 dark:hover:shadow-glass-dark"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary dark:text-accent">
                  <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {project.organization}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {project.period}
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                {project.title}
              </h3>

              <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                {project.area}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.description}
              </p>

              <div className="mt-5 border-t border-slate-200/70 pt-4 dark:border-slate-800">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Evidencia en CV
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {project.documentedEvidence.map((ev) => (
                    <li
                      key={ev}
                      className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{ev}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5 pt-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
