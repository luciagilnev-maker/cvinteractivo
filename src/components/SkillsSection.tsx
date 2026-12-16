"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Check, Info, Layers } from "lucide-react";
import { cvData } from "@/lib/cv";

const GROUP_FILTERS = [
  "Todas",
  "BI & Datos",
  "Analítica de Negocio",
  "Marketing & Mercado",
  "Herramientas",
] as const;

export function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState<string>("Todas");
  const [selectedSkillId, setSelectedSkillId] = useState<string>(
    cvData.skills.highlighted[0].id
  );

  const filteredSkills = useMemo(() => {
    if (activeGroup === "Todas") return cvData.skills.highlighted;
    return cvData.skills.highlighted.filter((s) => s.group === activeGroup);
  }, [activeGroup]);

  const selectedSkill =
    cvData.skills.highlighted.find((s) => s.id === selectedSkillId) ??
    cvData.skills.highlighted[0];

  // Count how many highlighted skills fall in each group for the SVG distribution chart
  const groupCounts = useMemo(() => {
    const groups = [
      { label: "BI & Datos", short: "BI & Datos", color: "#2563EB" },
      { label: "Analítica de Negocio", short: "Analítica", color: "#14B8A6" },
      { label: "Marketing & Mercado", short: "Mercado", color: "#3B82F6" },
      { label: "Herramientas", short: "Office", color: "#0D9488" },
    ];
    return groups.map((g) => ({
      ...g,
      count: cvData.skills.highlighted.filter((s) => s.group === g.label)
        .length,
    }));
  }, []);

  const maxGroupCount = Math.max(...groupCounts.map((g) => g.count), 1);

  return (
    <section
      id="skills"
      className="border-t border-slate-200/60 bg-slate-50/50 py-16 dark:border-slate-800/60 dark:bg-slate-950/40"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary dark:text-accent">
              <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Skills y competencias</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Mapa visual de habilidades del CV
            </h2>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            <Info className="h-3.5 w-3.5 text-primary dark:text-accent" aria-hidden="true" />
            <span>
              Basado en menciones verificadas del CV (sin porcentajes ficticios)
            </span>
          </div>
        </motion.div>

        {/* Filter pills */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar habilidades por categoría"
        >
          {GROUP_FILTERS.map((group) => {
            const isActive = activeGroup === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setActiveGroup(group)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-primary text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700"
                }`}
              >
                {group}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Chart 1: Interactive CV Evidence Matrix */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/75">
            <div className="flex items-center justify-between border-b border-slate-200/70 pb-4 dark:border-slate-800">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Índice de presencia documentada en CV
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Número de secciones/experiencias del CV donde consta cada skill
                </p>
              </div>
              <span className="font-mono text-xs text-slate-400">
                max 3 fuentes
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {filteredSkills.map((skill, idx) => {
                const count = skill.cvSources.length;
                const widthPercent = Math.round((count / 3) * 100);
                const isSelected = skill.id === selectedSkillId;

                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setSelectedSkillId(skill.id)}
                    className={`w-full rounded-2xl border p-3 text-left transition-all ${
                      isSelected
                        ? "border-primary/40 bg-primary/5 dark:border-accent/40 dark:bg-accent/5"
                        : "border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {skill.name}
                        </span>
                        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {skill.group}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-semibold text-primary dark:text-accent">
                        {count} {count === 1 ? "sección" : "secciones"}
                      </span>
                    </div>

                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${widthPercent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.04 }}
                        className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right column: Selected skill evidence + SVG Distribution Chart + Verbatim lists */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Selected skill trace */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/75">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary dark:text-accent">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Trazabilidad en el CV</span>
              </div>
              <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                {selectedSkill.name}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Literal en CV: «{selectedSkill.cvLabel}»
              </p>
              <ul className="mt-4 space-y-2">
                {selectedSkill.cvSources.map((src) => (
                  <li
                    key={src}
                    className="flex items-center gap-2 rounded-xl border border-slate-200/70 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200"
                  >
                    <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>{src}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* SVG Bar Distribution by Area */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/75">
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Distribución por área de competencia
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Recuento de skills destacadas por bloque
              </p>

              <div className="mt-4">
                <svg
                  viewBox="0 0 320 150"
                  className="w-full"
                  role="img"
                  aria-label="Gráfico de barras de habilidades por área"
                >
                  {groupCounts.map((g, i) => {
                    const barMaxH = 88;
                    const barH = Math.round((g.count / maxGroupCount) * barMaxH);
                    const x = 22 + i * 74;
                    const y = 112 - barH;
                    return (
                      <g key={g.label}>
                        <rect
                          x={x}
                          y={24}
                          width={46}
                          height={barMaxH}
                          rx={10}
                          className="fill-slate-100 dark:fill-slate-800/70"
                        />
                        <rect
                          x={x}
                          y={y}
                          width={46}
                          height={barH}
                          rx={10}
                          fill={g.color}
                          opacity={0.9}
                        />
                        <text
                          x={x + 23}
                          y={y - 6}
                          textAnchor="middle"
                          className="fill-slate-700 text-[11px] font-bold dark:fill-slate-200"
                        >
                          {g.count}
                        </text>
                        <text
                          x={x + 23}
                          y={134}
                          textAnchor="middle"
                          className="fill-slate-500 text-[10px] font-medium dark:fill-slate-400"
                        >
                          {g.short}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Complete verbatim CV skills summary */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Habilidades analíticas y técnicas (CV)
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {cvData.skills.verbatimList.technicalAndAnalytical.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary dark:border-primary/30 dark:bg-primary/15 dark:text-blue-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Habilidades comerciales y transversales (CV)
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {cvData.skills.verbatimList.commercialAndInterpersonal.map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-accent/25 bg-accent/10 px-3 py-1 text-xs font-medium text-accent-600 dark:border-accent/30 dark:bg-accent/15 dark:text-accent"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
