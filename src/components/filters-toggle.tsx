"use client";

import { useState, type ReactNode } from "react";

interface FiltersToggleProps {
  filters: ReactNode;
  products: ReactNode;
  sortSelect: ReactNode;
}

export function FiltersToggle({ filters, products, sortSelect }: FiltersToggleProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="sticky top-16 z-10 -mx-4 border-b border-border bg-background/70 px-4 pb-4 pt-2 backdrop-blur supports-[backdrop-filter]:bg-background/55 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
        <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-2 text-sm font-semibold transition hover:bg-surface-2"
        >
          {open ? "Ocultar filtros" : "Mostrar filtros"}
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
            <path
              d="M4 6h16M7 12h10M10 18h4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs font-semibold uppercase tracking-wide text-muted sm:inline">
            Ordenar
          </span>
          <div className="rounded-full border border-border bg-surface/70 px-3 py-1.5">
            {sortSelect}
          </div>
        </div>
        </div>
      </div>

      <div className={`mt-8 grid gap-8 ${open ? "lg:grid-cols-[320px,1fr]" : ""}`}>
        {open && (
          <aside>
            <div className="text-xs font-semibold uppercase tracking-wide text-muted">Filtros</div>
            <div className="mt-5 ui-card p-5">{filters}</div>
          </aside>
        )}

        <section>{products}</section>
      </div>
    </>
  );
}
