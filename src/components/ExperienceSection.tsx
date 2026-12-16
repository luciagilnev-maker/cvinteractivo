"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, ChevronRight } from "lucide-react";
import { cvData } from "@/lib/cv";

export function ExperienceSection() {
  const [selectedId, setSelectedId] = useState<string>(
    cvData.experience[0].id
  );

  const activeExp =
    cvData.experience.find((e) => e.id === selectedId) ?? cvData.experience[0];

  return (
    <section
      id="experiencia"
      className="border-t border-slate-200/60 bg-slate-50/50 py-16 dark:border-slate-800/60 dark:bg-slate-950/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary dark:text-accent">
            <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Experiencia profesional</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Timeline interactiva
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Selecciona cada experiencia para consultar el cargo, las
            responsabilidades y las competencias documentadas en el CV.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Interactive timeline list */}
          <div className="relative space-y-3 lg:col-span-5" role="tablist" aria-label="Experiencia profesional">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-[19px] top-4 w-px bg-slate-200 dark:bg-slate-800"
            />
            {cvData.experience.map((exp) => {
              const isSelected = exp.id === selectedId;
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(exp.id)}
                  className={`group relative flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? "border-primary/40 bg-white shadow-glass dark:border-accent/40 dark:bg-slate-900 dark:shadow-glass-dark"
                      : "border-transparent bg-transparent hover:border-slate-200 hover:bg-white/60 dark:hover:border-slate-800 dark:hover:bg-slate-900/40"
                  }`}
                >
                  <span
                    className={`relative z-10 mt-1 flex h-3 w-3 shrink-0 rounded-full ring-4 transition-colors ${
                      isSelected
                        ? "bg-primary ring-primary/20 dark:bg-accent dark:ring-accent/20"
                        : "bg-slate-300 ring-white dark:bg-slate-700 dark:ring-slate-950"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-display text-sm font-bold text-slate-900 dark:text-white">
                        {exp.company}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                          exp.isCurrent
                            ? "bg-accent/15 text-accent-600 dark:text-accent"
                            : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                      >
                        {exp.period}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-slate-600 dark:text-slate-400">
                      {exp.role}
                    </p>
                  </div>
                  <ChevronRight
                    className={`mt-1 h-4 w-4 shrink-0 transition-transform ${
                      isSelected
                        ? "translate-x-0.5 text-primary dark:text-accent"
                        : "text-slate-400 opacity-0 group-hover:opacity-100"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeExp.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="h-full rounded-3xl border border-slate-200/80 bg-white p-6 shadow-glass sm:p-8 dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-glass-dark"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 pb-5 dark:border-slate-800">
                  <div>
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary dark:bg-primary/20 dark:text-blue-300">
                      {activeExp.category}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">
                      {activeExp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                      {activeExp.company}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-primary dark:text-accent" aria-hidden="true" />
                    <span>{activeExp.period}</span>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Responsabilidades documentadas
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeExp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-slate-200/70 pt-5 dark:border-slate-800">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Competencias desarrolladas
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeExp.competencies.map((comp) => (
                      <span
                        key={comp}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                      >
                        {comp}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
