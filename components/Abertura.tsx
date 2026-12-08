"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, SplitText, useGSAP } from "./gsap";

// Capítulo 0. Protagonista: o traço do ramo. Todo o resto acompanha.
export default function Abertura() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const visited = sessionStorage.getItem("ste-abertura") === "1";
        sessionStorage.setItem("ste-abertura", "1");
        const k = visited ? 0.45 : 1; // segunda visita: versão curta

        const split = SplitText.create("[data-title]", { type: "words", mask: "words" });
        gsap.set("[data-hero]", { opacity: 1 });

        const tl = gsap.timeline({ defaults: { ease: "steOut" } });
        tl.from("[data-branch] path", { drawSVG: "0%", duration: 1.6 * k, stagger: { each: 0.12 * k, from: "start" } }, 0)
          .from(split.words, { yPercent: 100, duration: 0.7 * k, stagger: 0.06 * k }, 0.35 * k)
          .from("[data-script]", { opacity: 0, y: 10, duration: 0.6 * k }, 0.5 * k)
          .from("[data-support]", { opacity: 0, y: 6, duration: 0.5 * k }, 0.62 * k)
          .from("[data-photo]", { clipPath: "inset(100% 0% 0% 0%)", duration: 0.9 * k, ease: "steInOut" }, 1.0 * k)
          .from("[data-photo] img", { scale: 1.08, duration: 1.4 * k }, 1.0 * k);
        return () => split.revert();
      });
    },
    { scope: root }
  );

  return (
    <section id="inicio" ref={root} className="relative mx-auto flex min-h-svh max-w-7xl flex-col items-center gap-12 px-5 pt-28 pb-24 md:flex-row md:gap-16 md:px-10 md:pt-24">
      <div className="relative flex-1">
        <svg data-hero data-branch aria-hidden="true" viewBox="0 0 180 260" fill="none" stroke="#141414" strokeWidth="0.9" strokeLinecap="round"
          className="absolute -top-20 right-0 h-36 w-auto md:-top-10 md:h-64">
          <path d="M92 258 C 89 210, 97 165, 93 120 C 90 84, 99 50, 110 10" />
          <path d="M92 196 C 68 186, 54 168, 48 144 C 70 148, 86 166, 92 196" />
          <path d="M94 150 C 116 136, 128 116, 132 92 C 112 100, 97 120, 94 150" />
          <path d="M93 108 C 77 98, 68 84, 66 66 C 82 74, 91 90, 93 108" />
          <path d="M103 58 C 117 50, 125 38, 127 22 C 113 28, 105 42, 103 58" />
          <path d="M110 10 C 106 6, 104 3, 106 0" />
        </svg>
        <p data-hero data-support className="mb-6 pr-28 text-xs leading-relaxed tracking-[0.24em] text-graphite uppercase md:pr-0">
          especialista em fineline e botânica · Curitiba
        </p>
        <h1 data-hero data-title className="font-serif text-[clamp(3rem,7vw,5.5rem)] leading-[0.98] font-light tracking-[0.06em] uppercase">
          Linhas suaves,
        </h1>
        <p data-hero data-script className="-mt-1 font-script text-[clamp(2.8rem,6.5vw,5rem)] leading-none">significado intenso</p>
        <p data-hero data-support className="mt-8 max-w-md text-[17px] leading-relaxed font-light text-[#3a3835]">
          Artes delicadas, detalhadas, arranjos refinados e rastelado suave. Cada peça nasce de uma ideia sua e termina na sua pele.
        </p>
        <div data-hero data-support className="mt-8 flex flex-wrap gap-3">
          <a href="/orcamento" className="press press-dark inline-flex min-h-12 items-center bg-ink px-7 text-sm tracking-wide text-paper">quero um orçamento</a>
          <a href="#jornada" className="press press-light inline-flex min-h-12 items-center border border-ink px-7 text-sm tracking-wide">ver como nasce uma tattoo</a>
        </div>
      </div>
      <div data-hero data-photo className="relative aspect-[4/5] w-full max-w-md flex-1 overflow-hidden md:max-w-[440px]">
        <Image src="/img/hero.webp" alt="Tatuagem floral fineline nas costas" fill priority sizes="(min-width: 768px) 440px, 100vw" className="object-cover grayscale" />
      </div>
    </section>
  );
}
