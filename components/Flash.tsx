"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export type FlashItem = { slug: string; nome: string; img: string; w: number; h: number; tamanho: string; status: "disponível" | "reservado" };

// Card de flash: primeiro o traço no papel; ao tocar (ou passar o mouse), o mesmo traço sobre a pele.
export default function Flash({ f }: { f: FlashItem }) {
  const [pele, setPele] = useState(false);
  const livre = f.status === "disponível";
  return (
    <article className="group">
      <button type="button" onClick={() => setPele((v) => !v)} aria-pressed={pele}
        aria-label={`${f.nome}: ver ${pele ? "no papel" : "na pele"}`}
        className="flash relative block aspect-[4/5] w-full overflow-hidden bg-[#ece8e1]" data-pele={pele}>
        <span aria-hidden="true" className="flash-pele absolute inset-0" />
        <span className="absolute inset-[14%] block">
          <Image src={f.img} alt="" fill sizes="(min-width: 768px) 30vw, 50vw" className="flash-traco object-contain" />
        </span>
        <span className="absolute bottom-3 left-3 bg-paper/90 px-2 py-1 text-[11px] tracking-[0.16em] uppercase">{pele ? "na pele" : "no papel"}</span>
      </button>
      <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
        <h2 className="min-w-0 font-serif text-xl font-light tracking-[0.05em] uppercase">{f.nome}</h2>
        <span className={`text-[11px] tracking-[0.16em] uppercase ${livre ? "text-ink" : "text-graphite line-through"}`}>{f.status}</span>
      </div>
      <p className="mt-1 text-sm text-graphite">{f.tamanho}</p>
      {livre ? (
        <Link href={`/orcamento?flash=${f.slug}`} className="press press-dark mt-4 inline-flex min-h-11 items-center bg-ink px-5 text-sm tracking-wide text-paper">quero esse</Link>
      ) : (
        <p className="mt-4 inline-flex min-h-11 items-center text-sm text-graphite">já tem dona</p>
      )}
    </article>
  );
}
