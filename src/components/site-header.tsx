"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import Container from "@/components/container";
import ThemeToggle from "@/components/theme-toggle";
import { useCart } from "@/hooks/use-cart";

const nav = [
  { href: "/", label: "Inicio" },
  { href: "/tienda/suplementos", label: "Suplementos" },
  { href: "/tienda/ropa", label: "Ropa" },
  { href: "/gimnasio", label: "Gimnasio" },
  { href: "/contacto", label: "Contacto" },
];

export default function SiteHeader() {
  const { count } = useCart();
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/75 backdrop-blur supports-[backdrop-filter]:bg-background/65">
      <Container className="flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/splementos.png"
              alt="Muñek Suplementos"
              width={56}
              height={56}
              priority
              className="h-12 w-12 object-contain"
              sizes="48px"
            />
            <span className="hidden sm:block">
              <span className="block text-sm font-semibold leading-4">Muñek</span>
              <span className="block text-xs text-muted">Suplementos</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={
                  "rounded-full px-3 py-2 text-sm font-medium transition " +
                  (isActive(item.href)
                    ? "bg-surface text-foreground shadow-[0_1px_0_rgba(0,0,0,0.06)]"
                    : "text-muted hover:bg-surface hover:text-foreground")
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/pedidos"
            className="relative inline-flex h-9 items-center justify-center rounded-full border border-border bg-surface/70 px-3 text-xs font-medium text-foreground transition hover:bg-surface-2"
            aria-label="Ver mis pedidos"
            title="Mis pedidos"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
              <path
                d="M7 7h10v14H7V7Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M9 3h6v4H9V3Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M9 12h6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M9 16h6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span className="ml-2 hidden sm:inline">Pedidos</span>
          </Link>
          <Link
            href="/carrito"
            className="relative inline-flex h-9 items-center justify-center rounded-full border border-border bg-surface px-3 text-xs font-medium text-foreground transition hover:bg-surface-2"
            aria-label="Ir al carrito"
            title="Carrito"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
              <path
                d="M6 6h15l-1.5 9h-12L6 6Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M6 6 5 3H2"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
                fill="currentColor"
              />
            </svg>
            <span className="ml-2 hidden sm:inline">Carrito</span>
            {count > 0 ? (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold text-white">
                {count}
              </span>
            ) : null}
          </Link>
          <ThemeToggle />
        </div>
      </Container>

      <div className="border-t border-border lg:hidden">
        <Container className="flex items-center gap-2 overflow-x-auto py-2">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={
                "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition " +
                (isActive(item.href)
                  ? "bg-surface text-foreground"
                  : "text-muted hover:bg-surface hover:text-foreground")
              }
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/pedidos"
            className="whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-muted transition hover:bg-surface hover:text-foreground"
          >
            Pedidos
          </Link>
        </Container>
      </div>
    </header>
  );
}
