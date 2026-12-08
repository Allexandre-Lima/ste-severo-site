"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "./gsap";

// O fio que liga a abertura à jornada: desenha conforme a rolagem (scrub), nunca trava a página.
export default function Fio() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-fio]", {
          drawSVG: "0%",
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 75%", end: "bottom 40%", scrub: 0.6 },
        });
        gsap.from("[data-fio-text]", {
          opacity: 0, y: 12, ease: "steOut", duration: 0.7,
          scrollTrigger: { trigger: "[data-fio-text]", start: "top 80%", toggleActions: "play none none reverse" },
        });
      });
    },
    { scope: root }
  );
  return (
    <div ref={root} className="relative mx-auto flex h-[70svh] max-w-7xl flex-col items-center justify-center px-5">
      <svg aria-hidden="true" viewBox="0 0 40 600" preserveAspectRatio="none" className="absolute inset-y-0 left-1/2 h-full w-10 -translate-x-1/2" fill="none" stroke="#141414" strokeWidth="1">
        <path data-fio d="M20 0 C 14 120, 28 220, 18 320 C 10 420, 26 500, 20 600" />
      </svg>
      <p data-fio-text className="relative bg-paper px-6 py-4 text-center font-serif text-2xl leading-snug font-light md:text-3xl">
        Toda tattoo começa <span className="font-script text-4xl md:text-5xl">com uma ideia</span>
      </p>
    </div>
  );
}
