"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, BadgeCheck, GraduationCap } from "lucide-react";
import { cvData } from "@/lib/cv";

export function EducationSection() {
  return (
    <section id="educacion" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary dark:text-accent">
          <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Formación académica</span>
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Educación y certificaciones
        </h2>
      </motion.div>

      {/* Education cards */}
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {cvData.education.map((edu, index) => (
          <motion.article
            key={edu.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white/85 p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-glass dark:border-slate-800/80 dark:bg-slate-900/70 dark:hover:border-accent/40 dark:hover:shadow-glass-dark"
          >
            <div
              aria-hidden="true"
              className="absolute right-0 top-0 h-24 w-24 -translate-y-8 translate-x-8 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 blur-xl transition-opacity group-hover:opacity-100"
            />
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary dark:bg-primary/20 dark:text-blue-300">
                  {edu.focus}
                </span>
                <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                  {edu.period}
                </span>
              </div>

              <h3 className="mt-5 font-display text-lg font-bold leading-snug text-slate-900 dark:text-white">
                {edu.title}
              </h3>
            </div>

            <p className="mt-4 border-t border-slate-200/60 pt-4 text-sm font-medium text-slate-600 dark:border-slate-800 dark:text-slate-300">
              {edu.institution}
            </p>
          </motion.article>
        ))}
      </div>

      {/* Certifications (Section 7) */}
      <div id="certificaciones" className="mt-10">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
          <Award className="h-4 w-4 text-primary dark:text-accent" aria-hidden="true" />
          <h3>Certificados profesionales</h3>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {cvData.certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-600 dark:text-accent">
                <BadgeCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {cert.title}
                </p>
                {cert.institution && (
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {cert.institution}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
