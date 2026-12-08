"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, useGSAP } from "./gsap";
import { destaques, porSlug } from "@/lib/trabalhos";

// Capítulo 05. Seis trabalhos, cada um com uma linha de significado.
// O traço corre entre as fotos (scrub); cada foto se revela de cima para baixo ao entrar.
export default function Historias() {
  const root = useRef<HTMLElement>(null);
  const itens = destaques.map((s) => porSlug(s)!).filter(Boolean);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-linha]", {
          drawSVG: "0%", ease: "none",
          scrollTrigger: { trigger: "[data-grade]", start: "top 70%", end: "bottom 60%", scrub: 0.6 },
        });
        gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 82%", toggleActions: "play none none reverse" } });
          tl.from(card.querySelector("[data-foto]"), { clipPath: "inset(0% 0% 100% 0%)", duration: 0.6, ease: "steOut" })
            .from(card.querySelector("[data-foto] img"), { scale: 1.06, duration: 1, ease: "steOut" }, 0)
            .from(card.querySelectorAll("[data-legenda]"), { opacity: 0, y: 8, duration: 0.5, ease: "steOut", stagger: 0.06 }, 0.25);
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="historias" aria-labelledby="cap-historias" className="mx-auto max-w-6xl px-5 py-24 md:px-10 md:py-32">
      <p className="text-xs tracking-[0.24em] text-graphite uppercase">capítulo 05</p>
      <h2 id="cap-historias" className="mt-3 font-serif text-[clamp(2.2rem,5vw,4.5rem)] leading-none font-light tracking-[0.08em] uppercase">Outras histórias</h2>
      <p className="font-script text-[clamp(2rem,4vw,3.5rem)] leading-tight">cada traço, um motivo</p>

      <div data-grade className="relative mt-16 grid gap-16 md:mt-24 md:grid-cols-2 md:gap-x-24 md:gap-y-4">
        <svg aria-hidden="true" viewBox="0 0 40 1000" preserveAspectRatio="none" fill="none" stroke="#141414" strokeWidth="1"
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden h-full w-10 -translate-x-1/2 md:block">
          <path data-linha d="M20 0 C 4 120, 36 240, 20 360 C 6 480, 34 600, 20 720 C 8 820, 30 920, 20 1000" />
        </svg>
        {itens.map((t, i) => (
          <article key={t.slug} data-card className={i % 2 ? "md:mt-40" : ""}>
            <Link href={`/trabalhos/${t.slug}`} className="tone group block">
              <div data-foto className="relative aspect-[4/5] overflow-hidden bg-line">
                <Image src={t.img} alt={`${t.titulo}, tatuagem fineline no ${t.regiao}`} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover grayscale" />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 data-legenda className="font-serif text-2xl font-light tracking-[0.06em] uppercase">{t.titulo}</h3>
                <span data-legenda className="text-xs tracking-[0.2em] text-graphite uppercase">{t.regiao}</span>
              </div>
              <p data-legenda className="mt-2 max-w-sm text-[15px] leading-relaxed font-light text-[#3a3835]">{t.linha}</p>
            </Link>
          </article>
        ))}
      </div>

      <div className="mt-20 flex justify-center md:mt-28">
        <Link href="/trabalhos" className="press press-light inline-flex min-h-12 items-center border border-ink px-7 text-sm tracking-wide">ver todos os trabalhos</Link>
      </div>
    </section>
  );
}
