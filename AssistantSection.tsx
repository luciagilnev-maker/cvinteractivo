"use client";

import React, { useState } from "react";
import { Send, Sparkles, BookOpen } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  citations?: string[];
}

const SUGGESTED_QUESTIONS = [
  "¿Cuál es su experiencia en Telefónica?",
  "¿Qué está estudiando actualmente?",
  "¿Qué herramientas de datos domina?",
  "¿Qué nivel de inglés tiene?",
];

export function AssistantSection() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hola, soy el asistente de Lucía Gil Nevado. Pregúntame sobre su experiencia, formación, habilidades, proyectos o idiomas. Respondo exclusivamente con la información de su CV.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed }),
      });
      const data = (await res.json()) as {
        answer?: string;
        citations?: string[];
      };

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: data.answer || "No dispongo de esa información en el CV de Lucía.",
          citations: data.citations ?? [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: "assistant",
          text: "No dispongo de esa información en el CV de Lucía.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  return (
    <section
      id="asistente"
      className="border-t border-slate-200/60 bg-slate-50/50 py-16 dark:border-slate-800/60 dark:bg-slate-950/40"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary dark:text-accent">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Asistente de IA</span>
        </div>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
          Pregúntame sobre Lucía
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Gemelo digital profesional basado exclusivamente en el CV oficial. Sin alucinaciones ni datos inventados.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => void sendQuestion(q)}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-primary/40 hover:text-primary dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-accent/40 dark:hover:text-accent"
            >
              {q}
            </button>
          ))}
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-glass dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-glass-dark">
          <div className="max-h-96 space-y-4 overflow-y-auto p-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary text-white"
                      : "border border-slate-200/70 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-200"
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-slate-200/60 pt-2 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                      <BookOpen className="h-3 w-3 text-primary dark:text-accent" aria-hidden="true" />
                      <span>{msg.citations.join(" · ")}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-slate-200/70 bg-slate-50 px-4 py-3 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-950/70 dark:text-slate-400">
                  Consultando el CV de Lucía...
                </div>
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-200/70 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/50"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu pregunta sobre Lucía..."
              className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 disabled:opacity-50"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Enviar</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
