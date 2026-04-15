import Link from "next/link";
import Container from "@/components/container";

export const metadata = {
  title: "Tienda",
};

export default function ShopLandingPage() {
  return (
    <Container className="py-10">
      <div className="max-w-2xl space-y-2">
        <h1 className="text-4xl font-semibold tracking-tight">Tienda</h1>
        <p className="text-sm text-muted">
          Elige tu sección. Ropa y Suplementos tienen filtros y experiencia separadas.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Link
          href="/tienda/suplementos"
          className="group ui-card p-8 transition hover:shadow-[var(--shadow-md)]"
        >
          <div className="text-xs font-semibold uppercase tracking-wide text-muted">Sección</div>
          <div className="mt-2 text-2xl font-semibold tracking-tight">Suplementos</div>
          <p className="mt-2 text-sm text-muted">
            Proteína, creatina, pre-entrenos y combos.
          </p>
          <div className="mt-6 ui-btn-primary w-fit">
            Ver suplementos
          </div>
        </Link>

        <Link
          href="/tienda/ropa"
          className="group ui-card p-8 transition hover:shadow-[var(--shadow-md)]"
        >
          <div className="text-xs font-semibold uppercase tracking-wide text-muted">Sección</div>
          <div className="mt-2 text-2xl font-semibold tracking-tight">Ropa</div>
          <p className="mt-2 text-sm text-muted">Colecciones, tallas y piezas training/lifestyle.</p>
          <div className="mt-6 ui-btn-primary w-fit">
            Ver ropa
          </div>
        </Link>
      </div>
    </Container>
  );
}
