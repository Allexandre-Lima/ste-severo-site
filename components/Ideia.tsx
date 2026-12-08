"use client";
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "./gsap";

// Capítulo 01. Frases de ideia surgem palavra por palavra; o traço sublinha a palavra-chave.
// Frases de exemplo, no tom das legendas da Ste. As reais vêm das clientes, com permissão.
const frases = [
  { antes: "uma flor que a minha avó", chave: "plantava" },
  { antes: "o nome dela, na", chave: "letra dela" },
  { antes: "algo delicado, que seja", chave: "só meu" },
];

export default function Ideia() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-frase]").forEach((el) => {
          const split = SplitText.create(el.querySelector("[data-words]"), { type: "words", mask: "words" });
          const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 78%", toggleActions: "play none none reverse" } });
          tl.from(split.words, { yPercent: 100, duration: 0.6, ease: "steOut", stagger: { each: 0.07 } })
            .from(el.querySelector("[data-chave]"), { opacity: 0, y: 8, duration: 0.5, ease: "steOut" }, "-=0.25")
            .from(el.querySelector("[data-sublinha]"), { drawSVG: "0%", duration: 0.9, ease: "steOut" }, "-=0.2");
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} aria-labelledby="cap-ideia" className="mx-auto max-w-5xl px-5 pb-24 md:px-10 md:pb-40">
      <p id="cap-ideia" className="text-xs tracking-[0.24em] text-graphite uppercase">capítulo 01 · a ideia</p>
      <p className="mt-3 max-w-md text-[15px] leading-relaxed font-light text-[#3a3835] md:text-base">
        Às vezes é uma lembrança, uma frase, uma flor. Você me conta, eu escuto e a gente desenha junto.
      </p>
      <div className="mt-16 flex flex-col gap-20 md:mt-24 md:gap-28">
        {frases.map((f, i) => (
          <blockquote key={i} data-frase className={`max-w-3xl ${i % 2 ? "self-end text-right" : ""}`}>
            <p className="font-serif text-[clamp(1.9rem,4.6vw,3.6rem)] leading-[1.1] font-light">
              <span data-words>“{f.antes}</span>{" "}
              <span data-chave className="relative ml-[0.2em] inline-block font-script text-[1.25em] leading-none whitespace-nowrap">
                {f.chave}”
                <svg aria-hidden="true" viewBox="0 0 200 16" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full" fill="none" stroke="#141414" strokeWidth="1" strokeLinecap="round">
                  <path data-sublinha d="M2 10 C 50 4, 110 14, 198 6" />
                </svg>
              </span>
            </p>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
