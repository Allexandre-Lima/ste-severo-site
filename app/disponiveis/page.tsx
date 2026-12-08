import type { Metadata } from "next";
import Flash, { type FlashItem } from "@/components/Flash";

export const metadata: Metadata = {
  title: "Disponíveis",
  description: "Desenhos fineline prontos para tatuar (flash). Cada um é tatuado uma única vez.",
};

// Exemplos para a prévia, tirados do traço de trabalhos já feitos. Os flashes reais vêm do destaque "disponíveis".
const flashes: FlashItem[] = [
  { slug: "libelula", nome: "Libélula", img: "/img/flash/libelula.png", w: 548, h: 446, tamanho: "cerca de 8 cm", status: "disponível" },
  { slug: "nossa-senhora", nome: "Manto", img: "/img/flash/nossa-senhora.png", w: 376, h: 463, tamanho: "cerca de 7 cm", status: "disponível" },
  { slug: "libelula-estrela", nome: "Libélula e estrela", img: "/img/flash/libelula-estrela.png", w: 357, h: 599, tamanho: "cerca de 10 cm", status: "reservado" },
  { slug: "jardim", nome: "Jardim vertical", img: "/img/flash/jardim.png", w: 800, h: 2136, tamanho: "cerca de 35 cm", status: "disponível" },
  { slug: "borboleta-peito", nome: "Borboleta", img: "/img/flash/borboleta-peito.png", w: 284, h: 218, tamanho: "cerca de 9 cm", status: "disponível" },
  { slug: "borboleta", nome: "Mini borboleta", img: "/img/flash/borboleta.png", w: 120, h: 122, tamanho: "cerca de 3 cm", status: "disponível" },
];

export default function Disponiveis() {
  return (
    <main className="mx-auto max-w-7xl px-5 pt-28 pb-24 md:px-10 md:pt-36">
      <p className="text-xs tracking-[0.24em] text-graphite uppercase">flash</p>
      <h1 className="mt-3 font-serif text-[clamp(2.6rem,6vw,5rem)] leading-none font-light tracking-[0.08em] uppercase">Disponíveis</h1>
      <p className="font-script text-[clamp(2rem,4vw,3.2rem)] leading-tight">desenhados, esperando a pele certa</p>
      <p className="mt-6 max-w-lg text-[15px] leading-relaxed font-light text-[#3a3835] md:text-base">
        Desenhos prontos que eu tatuo uma única vez. Toque no desenho para ver como ele fica na pele. Tamanho e posição a gente ajusta junto.
      </p>
      <div className="mt-14 grid grid-cols-2 gap-x-3 gap-y-12 md:grid-cols-3 md:gap-x-8">
        {flashes.map((f) => <Flash key={f.slug} f={f} />)}
      </div>
    </main>
  );
}
