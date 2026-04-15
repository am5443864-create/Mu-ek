import Link from "next/link";

import Container from "@/components/container";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface/40">
      <Container className="py-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <div className="text-sm font-semibold tracking-tight">Muñek Suplementos</div>
            <p className="text-sm text-muted">
              Suplementos, ropa deportiva y gimnasio. Compra seguro, rápido y con seguimiento.
            </p>
          </div>
          <div className="space-y-2">
            <div className="text-sm font-semibold">Tienda</div>
            <ul className="space-y-1 text-sm text-muted">
              <li>
                <Link className="hover:text-foreground" href="/tienda">
                  Ver productos
                </Link>
              </li>
              <li>
                <Link className="hover:text-foreground" href="/pedidos">
                  Mis pedidos
                </Link>
              </li>
              <li>
                <Link className="hover:text-foreground" href="/contacto">
                  Soporte
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="text-sm font-semibold">Gimnasio</div>
            <ul className="space-y-1 text-sm text-muted">
              <li>
                <Link className="hover:text-foreground" href="/gimnasio">
                  Planes y horarios
                </Link>
              </li>
              <li>
                <Link className="hover:text-foreground" href="/contacto">
                  Entrenamiento personalizado
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <div className="text-sm font-semibold">Legal</div>
            <ul className="space-y-1 text-sm text-muted">
              <li>
                <Link className="hover:text-foreground" href="/politicas">
                  Políticas
                </Link>
              </li>
              <li>
                <Link className="hover:text-foreground" href="/contacto">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-7 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Muñek Suplementos. Todos los derechos reservados.</div>
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-brand" />
              Pago seguro
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-brand" />
              Envíos con tracking
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
