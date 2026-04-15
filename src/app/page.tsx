import Link from "next/link";

import Container from "@/components/container";

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(225,6,0,0.18),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(255,45,45,0.10),transparent_50%)]" />
        <Container className="py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
                Gimnasio + tienda oficial
                <span className="h-1 w-1 rounded-full bg-brand" />
                Envíos a todo el país
              </p>
              <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                Muñek Suplementos
                <span className="block text-muted">Suplementos, ropa y rendimiento real.</span>
              </h1>
              <p className="max-w-xl text-pretty text-base leading-7 text-muted">
                Compra suplementos alimenticios, ropa deportiva y accesorios. Conoce nuestro
                gimnasio, planes y asesoría para llevar tu entrenamiento al siguiente nivel.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/tienda"
                  className="ui-btn-primary"
                >
                  Ver tienda
                </Link>
                <Link
                  href="/gimnasio"
                  className="ui-btn-secondary"
                >
                  Conocer el gimnasio
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-4 text-sm">
                <div className="rounded-lg border border-border bg-surface p-4">
                  <div className="text-xl font-semibold">+100</div>
                  <div className="text-muted">Productos</div>
                </div>
                <div className="rounded-lg border border-border bg-surface p-4">
                  <div className="text-xl font-semibold">48h</div>
                  <div className="text-muted">Despacho</div>
                </div>
                <div className="rounded-lg border border-border bg-surface p-4">
                  <div className="text-xl font-semibold">Soporte</div>
                  <div className="text-muted">WhatsApp</div>
                </div>
              </div>
            </div>
            <div className="rounded-lg border border-border bg-surface p-6">
              <div className="space-y-4">
                <div className="text-sm font-medium text-muted">Destacados</div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-border bg-surface-2 p-4">
                    <div className="text-sm font-semibold">Proteína</div>
                    <div className="text-sm text-muted">Whey, isolate, vegan</div>
                  </div>
                  <div className="rounded-lg border border-border bg-surface-2 p-4">
                    <div className="text-sm font-semibold">Creatina</div>
                    <div className="text-sm text-muted">Monohidrato y blends</div>
                  </div>
                  <div className="rounded-lg border border-border bg-surface-2 p-4">
                    <div className="text-sm font-semibold">Ropa deportiva</div>
                    <div className="text-sm text-muted">Minimal, cómoda, durable</div>
                  </div>
                  <div className="rounded-lg border border-border bg-surface-2 p-4">
                    <div className="text-sm font-semibold">Accesorios</div>
                    <div className="text-sm text-muted">Guantes, straps, botellas</div>
                  </div>
                </div>
                <div className="flex items-center justify-between rounded-lg border border-border bg-black p-4 text-white">
                  <div>
                    <div className="text-sm font-semibold">Únete al gimnasio</div>
                    <div className="text-xs text-white/70">Plan mensual + asesoría</div>
                  </div>
                  <Link
                    href="/contacto"
                    className="inline-flex h-9 items-center justify-center rounded-full bg-white px-4 text-xs font-medium text-black"
                  >
                    Cotizar
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container className="py-14">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Compra por categoría</h2>
              <p className="mt-2 text-sm text-muted">
                Encuentra rápido lo que necesitas.
              </p>
            </div>
            <Link href="/tienda" className="text-sm font-medium underline">
              Ver todo
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Suplementos", desc: "Proteínas, creatina, pre", href: "/tienda" },
              { title: "Ropa", desc: "Camisetas, shorts, sets", href: "/tienda" },
              { title: "Accesorios", desc: "Straps, guantes, botellas", href: "/tienda" },
              { title: "Combos", desc: "Ahorra con packs", href: "/tienda" },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-lg border border-border bg-surface p-5 transition hover:bg-surface-2"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold">{item.title}</div>
                    <div className="mt-1 text-sm text-muted">{item.desc}</div>
                  </div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-sm transition group-hover:border-brand">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
