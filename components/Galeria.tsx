"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { categorias, trabalhos, type Categoria } from "@/lib/trabalhos";

// Portfólio: a pessoa está procurando, não assistindo. Filtro instantâneo, troca com fade de 200ms.
export default function Galeria() {
  const inicial = useSearchParams().get("c");
  const [filtro, setFiltro] = useState<Categoria | "todos">(categorias.some((c) => c.id === inicial) ? (inicial as Categoria) : "todos");
  const lista = filtro === "todos" ? trabalhos : trabalhos.filter((t) => t.categoria === filtro);
  const opcoes: { id: Categoria | "todos"; nome: string }[] = [{ id: "todos", nome: "todos" }, ...categorias];

  return (
    <>
      <div role="group" aria-label="filtrar por categoria" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
        {opcoes.map((c) => (
          <button key={c.id} type="button" onClick={() => setFiltro(c.id)} aria-pressed={filtro === c.id}
            className="press min-h-11 shrink-0 border border-line px-4 text-sm tracking-wide text-graphite aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper">
            {c.nome}
          </button>
        ))}
      </div>
      <p className="mt-6 text-xs tracking-[0.2em] text-graphite uppercase" aria-live="polite">{lista.length} trabalhos</p>
      <ul key={filtro} className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:grid-cols-4">
        {lista.map((t, i) => (
          <li key={t.slug} className="fade-in" style={{ animationDelay: `${Math.min(i, 8) * 25}ms` }}>
            <Link href={`/trabalhos/${t.slug}`} className="tone block">
              <div className="relative aspect-[4/5] overflow-hidden bg-line">
                <Image src={t.img} alt={`${t.titulo}, tatuagem fineline no ${t.regiao}`} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="object-cover grayscale" />
              </div>
              <p className="mt-3 font-serif text-lg leading-tight font-light tracking-[0.04em] uppercase">{t.titulo}</p>
              <p className="mt-1 text-xs tracking-[0.16em] text-graphite uppercase">{t.regiao}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
