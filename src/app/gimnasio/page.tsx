import Container from "@/components/container";

export const metadata = {
  title: "Gimnasio",
};

export default function GymPage() {
  return (
    <Container className="py-10">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight">Gimnasio</h1>
          <p className="text-sm text-muted">
            Entrena con enfoque, técnica y constancia. Planes claros y espacio pensado para
            progresar.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              { t: "Musculación", d: "Zona de fuerza y máquinas" },
              { t: "Cardio", d: "Cintas, bicicletas y más" },
              { t: "Asesoría", d: "Objetivos y seguimiento" },
              { t: "Clases", d: "Rutinas guiadas (opcional)" },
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
        </div>

        <div className="rounded-lg border border-border bg-surface p-6">
          <div className="text-sm font-semibold">Planes (ejemplo)</div>
          <div className="mt-4 grid gap-3">
            {[
              { name: "Mensual", price: "$—", note: "Acceso completo" },
              { name: "Trimestral", price: "$—", note: "Mejor precio" },
              { name: "Personalizado", price: "$—", note: "Con coach" },
            ].map((p) => (
              <div
                key={p.name}
                className="flex items-center justify-between rounded-lg border border-border bg-background p-4"
              >
                <div>
                  <div className="text-sm font-semibold">{p.name}</div>
                  <div className="text-xs text-muted">{p.note}</div>
                </div>
                <div className="text-sm font-semibold">{p.price}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-border bg-surface-2 p-4">
            <div className="text-sm font-semibold">Horarios (placeholder)</div>
            <div className="mt-1 text-sm text-muted">
              Lun–Vie: 6:00–22:00 · Sáb: 8:00–16:00 · Dom: 9:00–13:00
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
