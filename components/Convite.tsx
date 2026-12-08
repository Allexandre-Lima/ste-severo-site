"use client";
import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "./gsap";

// Capítulo 06. O fio termina: o ramo se desenha e a assinatura "Ste" é escrita ao lado do botão.
export default function Convite() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 65%", once: true } });
        tl.from("[data-ramo] path", { drawSVG: "0%", duration: 1.4, ease: "steOut", stagger: 0.1 })
          .from("[data-titulo]", { opacity: 0, y: 14, duration: 0.7, ease: "steOut" }, 0.3)
          .from("[data-acao]", { opacity: 0, y: 8, duration: 0.5, ease: "steOut" }, 0.5)
          .from("[data-assina]", { clipPath: "inset(0% 100% 0% 0%)", duration: 1.1, ease: "steInOut" }, 0.9);
      });
    },
    { scope: root }
  );
  return (
    <section ref={root} id="fim" aria-labelledby="cap-convite" className="relative mx-auto flex min-h-[80svh] max-w-4xl flex-col items-center justify-center px-5 py-28 text-center">
      <svg data-ramo aria-hidden="true" viewBox="0 0 180 260" fill="none" stroke="#141414" strokeWidth="0.9" strokeLinecap="round" className="mb-8 h-32 w-auto md:h-40">
        <path d="M92 258 C 89 210, 97 165, 93 120 C 90 84, 99 50, 110 10" />
        <path d="M92 196 C 68 186, 54 168, 48 144 C 70 148, 86 166, 92 196" />
        <path d="M94 150 C 116 136, 128 116, 132 92 C 112 100, 97 120, 94 150" />
        <path d="M93 108 C 77 98, 68 84, 66 66 C 82 74, 91 90, 93 108" />
        <path d="M103 58 C 117 50, 125 38, 127 22 C 113 28, 105 42, 103 58" />
      </svg>
      <p className="text-xs tracking-[0.24em] text-graphite uppercase">capítulo 06</p>
      <h2 id="cap-convite" data-titulo className="mt-4 font-serif text-[clamp(2.4rem,6vw,5rem)] leading-none font-light tracking-[0.06em] uppercase">
        Qual é a sua<br />história?
      </h2>
      <div data-acao className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <Link href="/orcamento" className="press press-dark inline-flex min-h-12 items-center bg-ink px-8 text-sm tracking-wide text-paper">quero um orçamento</Link>
        <Link href="/primeira-tattoo" className="link-line text-sm text-graphite">é a minha primeira tattoo</Link>
      </div>
      <p data-assina className="mt-10 font-script text-6xl md:text-7xl">Ste</p>
    </section>
  );
}
