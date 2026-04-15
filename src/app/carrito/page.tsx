import Container from "@/components/container";
import CartView from "@/components/cart/cart-view";

export const metadata = {
  title: "Carrito",
};

export default function CartPage() {
  return (
    <Container className="py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Carrito</h1>
      <p className="mt-2 text-sm text-muted">Edita cantidades y continúa al checkout.</p>
      <div className="mt-8">
        <CartView />
      </div>
    </Container>
  );
}
