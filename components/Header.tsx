"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/trabalhos", label: "trabalhos" },
  { href: "/disponiveis", label: "disponíveis" },
  { href: "/primeira-tattoo", label: "primeira tattoo" },
  { href: "/sobre", label: "sobre" },
];

export default function Header() {
  const path = usePathname();
  // O menu fica aberto só na página em que foi aberto: trocar de página o fecha
  const [abertoEm, setAbertoEm] = useState<string | null>(null);
  const open = abertoEm === path;
  const setOpen = (v: boolean) => setAbertoEm(v ? path : null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAbertoEm(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-paper/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-10">
        <Link href="/" className="font-serif text-lg tracking-[0.32em] uppercase">Ste Severo</Link>
        <nav aria-label="principal" className="hidden items-center gap-7 text-sm lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path.startsWith(l.href) ? "page" : undefined}
              className="link-line text-graphite aria-[current=page]:text-ink">{l.label}</Link>
          ))}
          <Link href="/orcamento" className="press press-dark inline-flex min-h-11 items-center bg-ink px-5 tracking-wide text-paper">quero um orçamento</Link>
        </nav>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-movel"
          className="press -mr-2 inline-flex min-h-11 min-w-11 items-center justify-center text-sm tracking-wide lg:hidden">
          {open ? "fechar" : "menu"}
        </button>
      </div>
      <div id="menu-movel" data-open={open} className="menu-sheet h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-line bg-paper lg:hidden" hidden={!open}>
        <nav aria-label="menu" className="flex flex-col px-5 py-4">
          <Link href="/" className="border-b border-line py-4 font-serif text-2xl font-light tracking-[0.08em] uppercase">início</Link>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="border-b border-line py-4 font-serif text-2xl font-light tracking-[0.08em] uppercase">{l.label}</Link>
          ))}
          <a href="https://www.instagram.com/stestattoo/" target="_blank" rel="noreferrer" className="py-4 text-sm text-graphite">@stestattoo no Instagram</a>
        </nav>
      </div>
    </header>
  );
}
