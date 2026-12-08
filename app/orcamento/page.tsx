import type { Metadata } from "next";
import { Suspense } from "react";
import Orcamento from "@/components/Orcamento";

export const metadata: Metadata = {
  title: "Orçamento",
  description: "Peça o orçamento da sua tatuagem fineline em poucos passos. A mensagem chega pronta no WhatsApp da Ste.",
};

export default function OrcamentoPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 pt-28 pb-24 md:px-10 md:pt-36">
      <p className="text-xs tracking-[0.24em] text-graphite uppercase">orçamento</p>
      <p className="mb-12 font-script text-[clamp(2rem,4vw,3.2rem)] leading-tight">me conta a sua ideia</p>
      <Suspense><Orcamento /></Suspense>
    </main>
  );
}
