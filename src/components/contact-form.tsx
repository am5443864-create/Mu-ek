"use client";

import { useState } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState<"idle" | "ok" | "error">("idle");
  const [error, setError] = useState<string>("");

  return (
    <form
      className="mt-4 space-y-4"
      onSubmit={async (e) => {
        e.preventDefault();
        setLoading(true);
        setDone("idle");
        setError("");

        const form = e.currentTarget;
        const data = new FormData(form);
        const payload = {
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          message: String(data.get("message") ?? ""),
        };

        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          const body = (await res.json().catch(() => null)) as
            | { error?: string }
            | null;
          setDone("error");
          setError(body?.error ?? "No se pudo enviar. Intenta otra vez.");
          setLoading(false);
          return;
        }

        form.reset();
        setDone("ok");
        setLoading(false);
      }}
    >
      <label className="block">
        <span className="text-xs font-medium text-muted">Nombre</span>
        <input
          name="name"
          required
          className="mt-2 ui-input"
        />
      </label>
      <label className="block">
        <span className="text-xs font-medium text-muted">Email</span>
        <input
          name="email"
          type="email"
          required
          className="mt-2 ui-input"
        />
      </label>
      <label className="block">
        <span className="text-xs font-medium text-muted">Mensaje</span>
        <textarea
          name="message"
          required
          className="mt-2 w-full resize-none rounded-xl border border-border bg-background/60 px-3 py-2 text-sm outline-none"
        />
      </label>
      <button
        disabled={loading}
        className="ui-btn-primary w-full disabled:opacity-60"
      >
        {loading ? "Enviando…" : "Enviar"}
      </button>
      {done === "ok" ? (
        <p className="text-xs text-muted">Mensaje enviado. Te responderemos pronto.</p>
      ) : null}
      {done === "error" ? (
        <p className="text-xs text-brand">{error}</p>
      ) : null}
    </form>
  );
}
