import Link from "next/link";

import AddToCartButton from "@/components/add-to-cart-button";
import Container from "@/components/container";
import { getProductBySlug } from "@/lib/catalog";
import { formatMoney } from "@/lib/money";

export default async function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = params;
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <Container className="py-10">
        <div className="rounded-lg border border-border bg-surface p-6">
          <div className="text-sm font-semibold">Producto no encontrado</div>
          <p className="mt-1 text-sm text-muted">Vuelve a la tienda para seguir comprando.</p>
          <Link
            href="/tienda"
            className="mt-4 inline-flex h-10 items-center justify-center rounded-lg bg-brand px-4 text-sm font-medium text-white transition hover:bg-brand-2"
          >
            Ir a tienda
          </Link>
        </div>
      </Container>
    );
  }

  const base = {
    id: product.id,
    slug: product.slug,
    name: product.name,
    priceCents: product.priceCents,
    imageUrl: product.imageUrl,
  };

  return (
    <Container className="py-10">
      <div className="mb-6 text-sm text-muted">
        <Link href="/tienda" className="underline hover:text-foreground">
          Tienda
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-lg border border-border bg-surface p-6">
          <div className="aspect-square w-full rounded-lg bg-surface-2" />
        </div>

        <div className="space-y-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">{product.name}</h1>
            <p className="mt-2 text-sm text-muted">{product.description}</p>
          </div>

          <div className="flex items-end justify-between rounded-lg border border-border bg-surface p-5">
            <div>
              <div className="text-xs font-medium text-muted">Precio</div>
              <div className="mt-1 text-2xl font-semibold">{formatMoney(product.priceCents)}</div>
              {product.compareAtCents ? (
                <div className="text-xs text-muted line-through">
                  {formatMoney(product.compareAtCents)}
                </div>
              ) : null}
            </div>
            <div className="text-xs text-muted">Categoría: {product.category}</div>
          </div>

          {product.optionType && product.optionValues?.length ? (
            <div className="rounded-lg border border-border bg-surface p-5">
              <div className="text-sm font-semibold">{product.optionType}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.optionValues.map((v) => (
                  <AddToCartButton
                    key={v}
                    product={base}
                    option={`${product.optionType}: ${v}`}
                    className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-background px-4 text-sm font-medium text-foreground transition hover:border-brand"
                  />
                ))}
              </div>
              <p className="mt-3 text-xs text-muted">
                Selecciona una opción para agregar al carrito.
              </p>
            </div>
          ) : (
            <AddToCartButton product={base} />
          )}

          <div className="rounded-lg border border-border bg-surface p-5">
            <div className="text-sm font-semibold">Envíos</div>
            <p className="mt-1 text-sm text-muted">
              Despacho 24–48h. El seguimiento aparece en “Mis pedidos” cuando completes la compra.
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
}
