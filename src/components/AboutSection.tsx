"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Globe2, Languages, User } from "lucide-react";
import { cvData } from "@/lib/cv";

export function AboutSection() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary dark:text-accent">
          <User className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Sobre mí</span>
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Perfil analítico con foco comercial
        </h2>
      </motion.div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Main presentation from CV */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur sm:p-8 lg:col-span-7 dark:border-slate-800/80 dark:bg-slate-900/60"
        >
          <div>
            <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary dark:bg-primary/20 dark:text-blue-300">
              Presentación profesional
            </span>
            <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-200">
              {cvData.personal.summary}
            </p>
          </div>

          <div className="mt-8 grid gap-4 border-t border-slate-200/70 pt-6 sm:grid-cols-3 dark:border-slate-800">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Formación dual
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                Marketing + Data Science
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Experiencia corporativa
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                Mutua Madrileña y Telefónica
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Base operativa
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                {cvData.personal.location}
              </p>
            </div>
          </div>
        </motion.article>

        {/* Languages & Achievements Bento */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          {/* Languages (Section 8) */}
          <motion.article
            id="idiomas"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-slate-800/80 dark:bg-slate-900/60"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Languages className="h-4 w-4 text-primary dark:text-accent" aria-hidden="true" />
              <h3>Idiomas</h3>
            </div>
            <div className="mt-4 space-y-3">
              {cvData.languages.map((lang) => (
                <div
                  key={lang.language}
                  className="flex items-center justify-between rounded-2xl border border-slate-200/70 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {lang.language}
                  </span>
                  <span className="rounded-full bg-accent/15 px-3 py-0.5 text-xs font-semibold text-accent-600 dark:text-accent">
                    {lang.level}
                  </span>
                </div>
              ))}
            </div>
          </motion.article>

          {/* Others & Achievements */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-slate-800/80 dark:bg-slate-900/60"
          >
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
              <Award className="h-4 w-4 text-primary dark:text-accent" aria-hidden="true" />
              <h3>Logros y actividades</h3>
            </div>
            <div className="mt-4 space-y-4">
              {cvData.othersAndAchievements.map((item) => (
                <div key={item.id} className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                      <Globe2 className="h-3.5 w-3.5 text-primary dark:text-accent" aria-hidden="true" />
                      {item.title}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
