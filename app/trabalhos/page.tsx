import type { Metadata } from "next";
import { Suspense } from "react";
import Galeria from "@/components/Galeria";

export const metadata: Metadata = {
  title: "Trabalhos",
  description: "Portfólio de tatuagens fineline: costas, florais, raminhos, minis, escritas, fé e homenagens. Curitiba.",
};

export default function Trabalhos() {
  return (
    <main className="mx-auto max-w-7xl px-5 pt-28 pb-24 md:px-10 md:pt-36">
      <p className="text-xs tracking-[0.24em] text-graphite uppercase">portfólio</p>
      <h1 className="mt-3 font-serif text-[clamp(2.6rem,6vw,5rem)] leading-none font-light tracking-[0.08em] uppercase">Trabalhos</h1>
      <p className="mb-10 font-script text-[clamp(2rem,4vw,3.2rem)] leading-tight">linhas suaves, uma a uma</p>
      <Suspense><Galeria /></Suspense>
    </main>
  );
}
