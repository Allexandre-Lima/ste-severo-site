"use client";
import { useRef } from "react";
import { gsap, useGSAP } from "./gsap";

// Revela a foto de um trabalho ao abrir a página: clip-path de baixo para cima, 600ms.
export default function FotoRevela({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(root.current, { clipPath: "inset(100% 0% 0% 0%)", duration: 0.6, ease: "steOut" });
        gsap.from(root.current!.querySelector("img"), { scale: 1.05, duration: 1, ease: "steOut" });
      });
    },
    { scope: root }
  );
  return <div ref={root} className={className}>{children}</div>;
}
