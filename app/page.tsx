import Header from "@/components/Header";
import Abertura from "@/components/Abertura";
import Fio from "@/components/Fio";
import Jornada from "@/components/Jornada";
import MobileCTA from "@/components/MobileCTA";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Abertura />
        <Fio />
        <Jornada />
        <section id="fim" className="mx-auto flex min-h-[70svh] max-w-3xl flex-col items-center justify-center gap-6 px-5 pt-24 pb-32 text-center">
          <p className="text-xs tracking-[0.24em] text-graphite uppercase">capítulos 05 e 06 · próxima etapa do protótipo</p>
          <h2 className="font-serif text-[clamp(2.2rem,5vw,4rem)] leading-tight font-light tracking-[0.06em] uppercase">Qual é a sua história?</h2>
          <a href="#inicio" className="press press-dark inline-flex min-h-12 items-center bg-ink px-7 text-sm tracking-wide text-paper">quero um orçamento</a>
        </section>
      </main>
      <MobileCTA />
    </>
  );
}
