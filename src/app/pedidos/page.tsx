import Container from "@/components/container";
import OrdersClient from "@/components/orders/orders-client";

export const metadata = {
  title: "Mis pedidos",
};

export default function OrdersPage() {
  return (
    <Container className="py-10">
      <div className="max-w-2xl space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Mis pedidos</h1>
        <p className="text-sm text-muted">
          Aquí verás tus compras recientes y el seguimiento asociado.
        </p>
      </div>

      <div className="mt-8">
        <OrdersClient />
      </div>
    </Container>
  );
}
