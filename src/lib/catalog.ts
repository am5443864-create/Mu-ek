export type ProductCategory = "Suplementos" | "Ropa" | "Accesorios" | "Combos";

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: ProductCategory;
  brand?: string;
  priceCents: number;
  compareAtCents?: number;
  imageUrl?: string;
  optionType?: "Sabor" | "Talla";
  optionValues?: string[];
  tags?: string[];
};

export const products: Product[] = [
  {
    id: "p_whey_1",
    slug: "whey-protein-classic",
    name: "Whey Protein Classic 2lb",
    description: "Proteína de suero para recuperación y ganancia muscular.",
    category: "Suplementos",
    brand: "Muñek",
    priceCents: 89900,
    compareAtCents: 99900,
    optionType: "Sabor",
    optionValues: ["Vainilla", "Chocolate", "Fresa"],
    tags: ["proteina", "whey"],
  },
  {
    id: "p_creatine_1",
    slug: "creatina-monohidrato-300g",
    name: "Creatina Monohidrato 300g",
    description: "Fuerza, potencia y rendimiento. Micronizada.",
    category: "Suplementos",
    brand: "Muñek",
    priceCents: 39900,
    tags: ["creatina"],
  },
  {
    id: "p_pre_1",
    slug: "pre-entreno-focus",
    name: "Pre-entreno Focus",
    description: "Energía y enfoque para entrenamientos intensos.",
    category: "Suplementos",
    brand: "Muñek",
    priceCents: 44900,
    optionType: "Sabor",
    optionValues: ["Frutos rojos", "Cítrico"],
    tags: ["pre", "energia"],
  },
  {
    id: "p_leggings_1",
    slug: "leggings-performance",
    name: "Leggings Performance",
    description: "Compresión ligera y ajuste cómodo.",
    category: "Ropa",
    brand: "Muñek",
    priceCents: 59900,
    optionType: "Talla",
    optionValues: ["S", "M", "L"],
    tags: ["ropa", "leggings", "training"],
  },
  {
    id: "p_tee_1",
    slug: "playera-oversize",
    name: "Playera Oversize",
    description: "Tela suave, caída premium. Minimalista.",
    category: "Ropa",
    brand: "Muñek",
    priceCents: 44900,
    optionType: "Talla",
    optionValues: ["S", "M", "L", "XL"],
    tags: ["ropa", "playeras", "lifestyle"],
  },
  {
    id: "p_straps_1",
    slug: "straps-pro",
    name: "Straps Pro",
    description: "Agarre firme para tirones pesados.",
    category: "Accesorios",
    brand: "Muñek",
    priceCents: 19900,
  },
  {
    id: "p_combo_1",
    slug: "combo-fuerza",
    name: "Combo Fuerza (Creatina + Pre)",
    description: "Pack para rendimiento: creatina + pre-entreno.",
    category: "Combos",
    brand: "Muñek",
    priceCents: 79900,
    compareAtCents: 84800,
    tags: ["combo"],
  },
];

export type ProductQuery = {
  q?: string;
  category?: ProductCategory | "";
  brand?: string | "";
  option?: string | "";
  tag?: string | "";
  min?: number | undefined;
  max?: number | undefined;
  sort?: "relevancia" | "precio_asc" | "precio_desc";
};

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug) ?? null;
}

export function getCatalogFacets(list: Product[] = products) {
  const categories = Array.from(new Set(list.map((p) => p.category))).sort();
  const brands = Array.from(new Set(list.map((p) => p.brand).filter(Boolean) as string[])).sort();
  const options = Array.from(
    new Set(
      list
        .flatMap((p) => p.optionValues ?? [])
        .map((x) => x.trim())
        .filter(Boolean)
    )
  ).sort();

  const tags = Array.from(
    new Set(
      list
        .flatMap((p) => p.tags ?? [])
        .map((x) => x.trim())
        .filter(Boolean)
    )
  ).sort();

  return { categories, brands, options, tags };
}

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .trim();
}

export function queryProducts(query: ProductQuery) {
  const q = query.q ? normalize(query.q) : "";

  let list = products.slice();

  if (query.category) {
    list = list.filter((p) => p.category === query.category);
  }

  if (query.brand) {
    list = list.filter((p) => (p.brand ?? "") === query.brand);
  }

  const min = query.min;
  const max = query.max;

  if (typeof min === "number") {
    list = list.filter((p) => p.priceCents >= min * 100);
  }

  if (typeof max === "number") {
    list = list.filter((p) => p.priceCents <= max * 100);
  }

  if (query.option) {
    const opt = normalize(query.option);
    list = list.filter((p) => (p.optionValues ?? []).some((v) => normalize(v) === opt));
  }

  if (query.tag) {
    const tag = normalize(query.tag);
    list = list.filter((p) => (p.tags ?? []).some((t) => normalize(t) === tag));
  }

  if (q) {
    list = list
      .map((p) => {
        const hay = normalize(
          [p.name, p.description, p.brand ?? "", p.category, ...(p.tags ?? [])].join(" ")
        );
        const score = hay.includes(q) ? 2 : 0;
        const tokenScore = q
          .split(/\s+/)
          .filter(Boolean)
          .reduce((acc, token) => acc + (hay.includes(token) ? 1 : 0), 0);
        return { p, s: score + tokenScore };
      })
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .map((x) => x.p);
  }

  if (query.sort === "precio_asc") list.sort((a, b) => a.priceCents - b.priceCents);
  if (query.sort === "precio_desc") list.sort((a, b) => b.priceCents - a.priceCents);

  return list;
}
