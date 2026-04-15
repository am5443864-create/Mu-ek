import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import AddToCartButton from "@/components/add-to-cart-button";
import Container from "@/components/container";
import { FiltersToggle } from "@/components/filters-toggle";
import {
  getCatalogFacets,
  queryProducts,
  type ProductCategory,
  type ProductQuery,
  products,
} from "@/lib/catalog";
import { formatMoney } from "@/lib/money";

export const metadata = {
  title: "Suplementos",
};

type Facets = ReturnType<typeof getCatalogFacets>;

type Sort = ProductQuery["sort"];

const inputClass =
  "ui-input";
const selectClass =
  "ui-input";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

function Filters({
  facets,
  q,
  brand,
  option,
  tag,
  min,
  max,
}: {
  facets: Facets;
  q: string;
  brand: string;
  option: string;
  tag: string;
  min: number | undefined;
  max: number | undefined;
}) {
  return (
    <div className="space-y-6">
      <Field label="Buscar">
        <input
          name="q"
          defaultValue={q}
          className={inputClass}
          placeholder="Whey, creatina, pre-entreno..."
        />
      </Field>

      <Field label="Tipo">
        <select name="tag" defaultValue={tag} className={selectClass} aria-label="Tipo">
          <option value="">Todos</option>
          {facets.tags.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Marca">
        <select name="brand" defaultValue={brand} className={selectClass} aria-label="Marca">
          <option value="">Todas</option>
          {facets.brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Sabor">
        <select name="option" defaultValue={option} className={selectClass} aria-label="Sabor">
          <option value="">Cualquiera</option>
          {facets.options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Precio mín.">
          <input
            name="min"
            defaultValue={typeof min === "number" ? String(min) : ""}
            className={inputClass}
            placeholder="$"
            inputMode="numeric"
          />
        </Field>
        <Field label="Precio máx.">
          <input
            name="max"
            defaultValue={typeof max === "number" ? String(max) : ""}
            className={inputClass}
            placeholder="$"
            inputMode="numeric"
          />
        </Field>
      </div>

      <button
        type="submit"
        className="inline-flex h-11 w-full items-center justify-center bg-foreground px-5 text-sm font-semibold text-background transition hover:opacity-90"
      >
        Aplicar
      </button>
      <Link
        href="/tienda/suplementos"
        className="inline-flex h-11 w-full items-center justify-center border border-border bg-transparent px-5 text-sm font-semibold text-foreground transition hover:bg-surface-2"
      >
        Limpiar
      </Link>
    </div>
  );
}

export default async function SupplementsShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;

  const q = typeof sp.q === "string" ? sp.q : "";
  const brand = typeof sp.brand === "string" ? sp.brand : "";
  const option = typeof sp.option === "string" ? sp.option : "";
  const tag = typeof sp.tag === "string" ? sp.tag : "";

  const sortRaw = typeof sp.sort === "string" ? sp.sort : "relevancia";
  const sort: Sort =
    sortRaw === "precio_asc" || sortRaw === "precio_desc" || sortRaw === "relevancia"
      ? sortRaw
      : "relevancia";

  const min = typeof sp.min === "string" && sp.min.trim() ? Number(sp.min) : undefined;
  const max = typeof sp.max === "string" && sp.max.trim() ? Number(sp.max) : undefined;

  const category: ProductCategory = "Suplementos";

  const baseList = products.filter((p) => p.category === category);
  const facets = getCatalogFacets(baseList);
  const list = queryProducts({ q, category, brand, option, tag, min, max, sort });

  return (
    <Container className="py-10">
      <header className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight">Suplementos</h1>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              Proteínas, creatina, pre-entrenos y más.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/tienda/ropa"
              className="inline-flex h-9 items-center justify-center border border-border bg-transparent px-4 text-xs font-semibold text-foreground transition hover:bg-surface-2"
            >
              Ir a Ropa
            </Link>
          </div>
        </div>
      </header>

      <form method="GET" className="mt-8">
        <FiltersToggle
          filters={
            <Filters
              facets={facets}
              q={q}
              brand={brand}
              option={option}
              tag={tag}
              min={min}
              max={max}
            />
          }
          sortSelect={
            <select
              name="sort"
              defaultValue={sort}
              aria-label="Ordenar por"
              className="h-10 border-0 bg-transparent text-sm font-semibold outline-none"
            >
              <option value="relevancia">Relevancia</option>
              <option value="precio_asc">Precio: menor a mayor</option>
              <option value="precio_desc">Precio: mayor a menor</option>
            </select>
          }
          products={
            <>
              {list.length === 0 ? (
                <div className="mt-6 border border-border bg-surface p-6 text-sm text-muted">
                  No se encontraron productos con esos filtros.
                </div>
              ) : (
                <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {list.map((p) => {
                    const hasSale =
                      typeof p.compareAtCents === "number" && p.compareAtCents > p.priceCents;
                    return (
                      <div key={p.id} className="group ui-card overflow-hidden transition hover:shadow-[var(--shadow-md)]">
                        <Link href={`/tienda/${p.slug}`} className="block">
                          <div className="relative aspect-[4/5] overflow-hidden bg-surface-2">
                            {p.imageUrl ? (
                              <Image
                                src={p.imageUrl}
                                alt={p.name}
                                fill
                                className="object-cover transition duration-500 group-hover:scale-[1.03]"
                                sizes="(max-width: 768px) 50vw, 33vw"
                              />
                            ) : (
                              <div className="absolute inset-0 bg-gradient-to-br from-surface-2 to-surface" />
                            )}

                            <div className="absolute left-3 top-3 inline-flex items-center gap-2">
                              {hasSale ? (
                                <span className="bg-brand px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                                  Oferta
                                </span>
                              ) : null}
                            </div>
                          </div>
                        </Link>

                        <div className="p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <Link
                                href={`/tienda/${p.slug}`}
                                className="block truncate text-sm font-semibold"
                              >
                                {p.name}
                              </Link>
                              <div className="mt-1 text-xs text-muted">{p.brand ?? "Muñek"}</div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-semibold">{formatMoney(p.priceCents)}</div>
                              {hasSale ? (
                                <div className="text-xs text-muted line-through">
                                  {formatMoney(p.compareAtCents!)}
                                </div>
                              ) : null}
                            </div>
                          </div>

                          <div className="mt-4 grid grid-cols-2 gap-3">
                            <AddToCartButton
                              product={{
                                id: p.id,
                                slug: p.slug,
                                name: p.name,
                                priceCents: p.priceCents,
                                imageUrl: p.imageUrl,
                              }}
                              className="h-11 w-full rounded-none bg-foreground px-4 text-sm font-semibold text-background hover:opacity-90"
                            />
                            <Link
                              href={`/tienda/${p.slug}`}
                              className="inline-flex h-11 w-full items-center justify-center border border-border bg-transparent px-4 text-sm font-semibold text-foreground transition hover:bg-surface-2"
                            >
                              Ver
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          }
        />
      </form>
    </Container>
  );
}
