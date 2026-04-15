import Container from "@/components/container";
import CheckoutClient from "@/components/checkout-client";

export const metadata = {
  title: "Checkout",
};

export default function CheckoutPage() {
  return (
    <Container className="py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Checkout</h1>
      <p className="mt-2 text-sm text-muted">
        Completa tus datos. En el siguiente paso conectamos Stripe y tracking por pedido.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr,420px]">
        <CheckoutClient />
        <div className="rounded-lg border border-border bg-surface p-6">
          <div className="text-sm font-semibold">Pago</div>
          <p className="mt-2 text-sm text-muted">
            Pasarela de pagos (Stripe) pendiente de integrar.
          </p>
          <div className="mt-4 rounded-lg border border-border bg-background p-4 text-xs text-muted">
            Variables a configurar luego: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET.
          </div>
        </div>
      </div>
    </Container>
  );
}
