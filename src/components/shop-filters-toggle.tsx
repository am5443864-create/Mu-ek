"use client";

import { useState } from "react";
import type { ReactNode } from "react";

export function ShopFiltersToggle({
  children,
  sortSelect,
}: {
  children: ReactNode;
  sortSelect: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold"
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

        <div className="inline-flex items-center gap-3 text-sm font-semibold">
          Ordenar por
          {sortSelect}
        </div>
      </div>

      <div className={`mt-6 grid gap-8 ${open ? "lg:grid-cols-[280px,1fr]" : ""}`}>
        {open && (
          <aside>
            <div className="text-xs font-semibold uppercase tracking-wide text-muted">Filtros</div>
            <div className="mt-6">{children}</div>
          </aside>
        )}
        <section id="products-section" />
      </div>
    </div>
  );
}
