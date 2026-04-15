import Container from "@/components/container";
import ContactForm from "@/components/contact-form";

export const metadata = {
  title: "Contacto",
};

export default function ContactPage() {
  return (
    <Container className="py-10">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">Contacto</h1>
          <p className="text-sm text-muted">
            Escríbenos para compras al por mayor, asesoría, planes del gimnasio o soporte de
            pedidos.
          </p>

          <div className="mt-6 grid gap-3">
            <div className="rounded-lg border border-border bg-surface p-5">
              <div className="text-sm font-semibold">WhatsApp</div>
              <div className="mt-1 text-sm text-muted">(agregar número)</div>
            </div>
            <div className="rounded-lg border border-border bg-surface p-5">
              <div className="text-sm font-semibold">Correo</div>
              <div className="mt-1 text-sm text-muted">(agregar correo)</div>
            </div>
            <div className="rounded-lg border border-border bg-surface p-5">
              <div className="text-sm font-semibold">Ubicación</div>
              <div className="mt-1 text-sm text-muted">(agregar dirección)</div>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-surface p-6">
          <div className="text-sm font-semibold">Envíanos un mensaje</div>
          <ContactForm />
        </div>
      </div>
    </Container>
  );
}
