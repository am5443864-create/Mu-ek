import Container from "@/components/container";

export const metadata = {
  title: "Políticas",
};

export default function PoliciesPage() {
  return (
    <Container className="py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Políticas</h1>
      <p className="mt-2 text-sm text-muted">
        Aquí agregaremos políticas de envíos, devoluciones, privacidad y términos.
      </p>

      <div className="mt-8 grid gap-4">
        {[
          { t: "Envíos", d: "Tiempos, cobertura y costos" },
          { t: "Devoluciones", d: "Condiciones y proceso" },
          { t: "Privacidad", d: "Tratamiento de datos" },
          { t: "Términos", d: "Uso del sitio y compras" },
        ].map((x) => (
          <div
            key={x.t}
            className="rounded-lg border border-border bg-surface p-5"
          >
            <div className="text-sm font-semibold">{x.t}</div>
            <div className="mt-1 text-sm text-muted">{x.d}</div>
          </div>
        ))}
      </div>
    </Container>
  );
}
