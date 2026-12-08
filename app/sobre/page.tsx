import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FotoRevela from "@/components/FotoRevela";

export const metadata: Metadata = {
  title: "Sobre a Ste",
  description: "Ste Severo, tatuadora especialista em fineline e botânica em Curitiba.",
};

// Textos provisórios, escritos no tom das legendas da Ste. A versão final vem dela.
export default function Sobre() {
  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-10 px-5 pt-28 pb-20 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center md:gap-16 md:px-10 md:pt-36">
        <div>
          <p className="text-xs tracking-[0.24em] text-graphite uppercase">sobre</p>
          <h1 className="mt-3 font-serif text-[clamp(2.6rem,6vw,5rem)] leading-none font-light tracking-[0.08em] uppercase">Oi, eu sou<br />a Ste</h1>
          <p className="font-script text-[clamp(2rem,4vw,3.2rem)] leading-tight">e eu desenho cada peça pra você</p>
          <div className="mt-8 flex max-w-md flex-col gap-5 text-[15px] leading-relaxed font-light text-[#3a3835] md:text-base">
            <p>Sou tatuadora em Curitiba, especialista em fineline e botânica. Meu trabalho é feito de linhas finas, sombras suaves e arranjos de flores pensados para o movimento do seu corpo.</p>
            <p>Nenhum desenho sai pronto da gaveta. Eu escuto a sua história, desenho do zero e ajusto com você até ficar do jeito que você imaginou, ou melhor.</p>
            <p>Atendo com hora marcada, com calma, e explico tudo antes de começar. Se for a sua primeira tattoo, melhor ainda.</p>
          </div>
        </div>
        <FotoRevela className="relative aspect-[4/5] overflow-hidden bg-line">
          <Image src="/img/trabalhos/061_bastidores.webp" alt="A Ste tatuando uma cliente no estúdio" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover grayscale" />
        </FotoRevela>
      </section>

      <section aria-labelledby="manifesto" className="bg-night text-paper">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-center md:px-10 md:py-32">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src="/img/trabalhos/163_artista.webp" alt="Silhueta da Ste na luz da janela" fill sizes="(min-width: 768px) 35vw, 100vw" className="object-cover grayscale" />
          </div>
          <div>
            <h2 id="manifesto" className="font-serif text-[clamp(2.6rem,6vw,5.5rem)] leading-none font-light tracking-[0.08em] uppercase">Cool girls<br />only</h2>
            <p className="mt-2 font-script text-4xl text-paper/80">✧ um jeito de ser, não um público</p>
            <ul className="mt-10 flex max-w-lg flex-col gap-5 font-serif text-2xl leading-snug font-light">
              <li>Delicada não é frágil.</li>
              <li>A tattoo é sua: o seu tempo, o seu corpo, a sua história.</li>
              <li>Linhas suaves, significado intenso.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10">
        <div className="grid gap-12 md:grid-cols-3">
          {[
            { t: "o estúdio", d: "Um espaço calmo e reservado em Curitiba, com tudo descartável e esterilizado. Endereço a confirmar." },
            { t: "o processo", d: "Conversa, desenho exclusivo, ajustes, sessão sem pressa e acompanhamento na cicatrização." },
            { t: "a agenda", d: "Abro a agenda pelo Instagram e atendo os pedidos pelo WhatsApp, por ordem de chegada." },
          ].map((b) => (
            <div key={b.t} className="border-t border-line pt-6">
              <h3 className="text-xs tracking-[0.24em] text-graphite uppercase">{b.t}</h3>
              <p className="mt-4 text-[15px] leading-relaxed font-light">{b.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap gap-3">
          <Link href="/orcamento" className="press press-dark inline-flex min-h-12 items-center bg-ink px-7 text-sm tracking-wide text-paper">quero um orçamento</Link>
          <a href="https://www.instagram.com/stestattoo/" target="_blank" rel="noreferrer" className="press press-light inline-flex min-h-12 items-center border border-ink px-7 text-sm tracking-wide">@stestattoo</a>
        </div>
        <p className="mt-10 text-xs text-graphite">Textos provisórios para a prévia.</p>
      </section>
    </main>
  );
}
