"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [campus, setCampus] = useState("Sede Tagua Tagua");
  const [topic, setTopic] = useState("Admisión y Matrículas");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-md border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <CheckCircle2
          className="mx-auto h-12 w-12 text-emerald-700"
          aria-hidden="true"
        />
        <h3 className="mt-4 font-display text-xl font-bold text-slate-950">
          ¡Mensaje registrado en modo demostración!
        </h3>
        <p className="mt-2 text-sm text-slate-700">
          Gracias, <strong>{name}</strong>. En producción este formulario
          enviará tu consulta sobre <strong>{topic}</strong> ({campus}) directo
          al correo oficial de Secretaría.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setMessage("");
          }}
          className="mt-6 inline-flex items-center rounded-full bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
        >
          Enviar otra consulta
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-md border border-slate-200 bg-white p-6 shadow-sm sm:p-8 space-y-5"
    >
      <div>
        <h3 className="font-display text-xl font-bold text-slate-950">
          Escríbenos directamente
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          Completa el formulario y el equipo de Secretaría responderá en horario
          hábil.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
          >
            Nombre completo
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej. María González"
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700/20"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
          >
            Correo electrónico
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nombre@correo.cl"
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700/20"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-campus"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
          >
            Sede
          </label>
          <select
            id="contact-campus"
            value={campus}
            onChange={(e) => setCampus(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700/20"
          >
            <option>Sede Tagua Tagua</option>
            <option>Sede Caburga</option>
            <option>Consulta general</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-topic"
            className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
          >
            Motivo de consulta
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700/20"
          >
            <option>Admisión y Matrículas</option>
            <option>Certificados y Mensualidades</option>
            <option>Acceso a FullCollege</option>
            <option>Convivencia Escolar / Protocolos</option>
            <option>Otra consulta</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-wide text-slate-700"
        >
          Mensaje
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Cuéntanos en qué podemos ayudarte (indica curso del estudiante si corresponde)..."
          className="mt-1.5 w-full rounded-md border border-slate-300 bg-surface-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-700/20"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-800 transition-colors sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        <span>Enviar consulta</span>
      </button>
    </form>
  );
}
