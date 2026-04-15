import Container from "@/components/container";
import OrderDetailClient from "@/components/orders/order-detail-client";

export const metadata = {
  title: "Pedido",
};

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  return (
    <Container className="py-10">
      <div className="max-w-2xl">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">Detalle del pedido</h1>
          <p className="text-sm text-muted">Resumen y seguimiento del envío.</p>
        </div>
        <div className="mt-8">
          <OrderDetailClient id={params.id} />
        </div>
      </div>
    </Container>
  );
}
