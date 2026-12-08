"use client";
import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "./gsap";

const capitulos = [
  { n: "02", titulo: "O desenho", script: "feito pra você", texto: "Sua ideia vira um desenho exclusivo, pensado para o movimento do seu corpo. Linha por linha, antes de qualquer agulha." },
  { n: "03", titulo: "A sessão", script: "sem pressa", texto: "O desenho vai para a pele em stencil e a sessão acontece com calma, no seu tempo, com tudo explicado." },
  { n: "04", titulo: "A pele", script: "para sempre", texto: "O traço vira tatuagem. Linhas suaves, um significado que agora é seu." },
];

/*
  Capítulos 2 a 4 numa cena fixa (pin) controlada pela rolagem (scrub).
  Um protagonista por momento: o desenho (02), a foto da sessão (03), a pele (04).
  Só opacity, transform e clip-path são animados.
*/
export default function Jornada() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        gsap.set(q("[data-cap]"), { autoAlpha: 0, y: 16 });
        gsap.set(q("[data-cap='0']"), { autoAlpha: 1, y: 0 });
        gsap.set(q("[data-sessao]"), { clipPath: "inset(0% 0% 0% 100%)" });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=320%", pin: q("[data-stage]")[0], scrub: 0.8, anticipatePin: 1 },
        });

        // 02 · o desenho cresce de baixo para cima, como o caule
        tl.fromTo(q("[data-desenho]"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 3 }, 0)
          .from(q("[data-progresso]"), { scaleY: 0, transformOrigin: "top", duration: 10 }, 0)

          // 03 · a sessão entra pela direita e cobre a cena
          .to(q("[data-cap='0']"), { autoAlpha: 0, y: -12, duration: 0.4, ease: "steOut" }, 3)
          .to(q("[data-sessao]"), { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "steInOut" }, 3.1)
          .to(q("[data-cap='1']"), { autoAlpha: 1, y: 0, duration: 0.5, ease: "steOut" }, 3.6)
          .from(q("[data-sessao] img"), { scale: 1.12, duration: 3 }, 3.1)
          .from(q("[data-agulha]"), { autoAlpha: 0, y: 24, duration: 0.8, ease: "steOut" }, 4.2)
          // por trás da sessão, o desenho vira stencil (foi para a pele)
          .to(q("[data-desenho]"), { autoAlpha: 0, duration: 0.3 }, 5)
          .to(q("[data-stencil]"), { autoAlpha: 1, duration: 0.3 }, 5)
          .to(q("[data-papel]"), { autoAlpha: 0, duration: 0.3 }, 5)
          .to(q("[data-pele-pb]"), { autoAlpha: 0.35, duration: 0.3 }, 5)

          // 04 · a sessão sai pela esquerda; o stencil se funde na pele
          .to(q("[data-cap='1']"), { autoAlpha: 0, y: -12, duration: 0.4, ease: "steOut" }, 5.6)
          .to(q("[data-sessao]"), { clipPath: "inset(0% 100% 0% 0%)", duration: 1.1, ease: "steInOut" }, 5.6)
          .to(q("[data-cap='2']"), { autoAlpha: 1, y: 0, duration: 0.5, ease: "steOut" }, 6.3)
          .to(q("[data-pele-pb]"), { autoAlpha: 1, duration: 1.6 }, 6.6)
          .to(q("[data-stencil]"), { autoAlpha: 0, filter: "blur(2px)", duration: 1.6 }, 6.8)
          .to(q("[data-pele-cor]"), { autoAlpha: 1, duration: 1.4 }, 8.4)
          .from(q("[data-assinatura]"), { autoAlpha: 0, y: 10, duration: 0.6, ease: "steOut" }, 9.2)
          .to({}, { duration: 0.6 }, 9.8);
      });
    },
    { scope: root }
  );

  return (
    <section id="jornada" ref={root} className="relative">
      {/* Versão com movimento (escondida quando a pessoa pede menos movimento) */}
      <div data-stage className="relative h-svh overflow-hidden motion-reduce:hidden">
        <div className="mx-auto grid h-full max-w-7xl grid-rows-[auto_1fr] gap-6 px-5 pt-24 pb-24 md:grid-cols-[1fr_auto] md:grid-rows-1 md:items-center md:gap-16 md:px-10 md:pt-20 md:pb-10">
          <div className="relative min-h-[11rem] md:min-h-[20rem]">
            <div className="absolute top-0 -left-5 hidden h-full w-px bg-line md:-left-10 md:block">
              <div data-progresso className="h-full w-px bg-ink" />
            </div>
            {capitulos.map((c, i) => (
              <div key={c.n} data-cap={i} className="absolute inset-0 flex flex-col justify-start md:justify-center">
                <p className="text-xs tracking-[0.24em] text-graphite uppercase">capítulo {c.n}</p>
                <h2 className="mt-3 font-serif text-[clamp(2.2rem,5vw,4.5rem)] leading-none font-light tracking-[0.08em] uppercase">{c.titulo}</h2>
                <p className="font-script text-[clamp(2rem,4vw,3.5rem)] leading-tight">{c.script}</p>
                <p className="mt-4 max-w-sm text-[15px] leading-relaxed font-light text-[#3a3835] md:text-base">{c.texto}</p>
              </div>
            ))}
          </div>

          <div className="relative mx-auto h-full w-full max-w-md min-h-0 overflow-hidden md:h-[82svh] md:w-[min(46vw,640px)] md:max-w-none">
            <div data-papel className="absolute inset-0 bg-[#ece8e1]" />
            <div className="absolute inset-y-5 left-1/2 aspect-[800/2136] -translate-x-1/2 md:inset-y-8">
              <Image data-pele-pb src="/img/pele.webp" alt="" fill sizes="30vh" className="object-cover opacity-0 grayscale" />
              <Image data-pele-cor src="/img/pele.webp" alt="Tatuagem floral fineline ao longo da coluna" fill sizes="30vh" className="object-cover opacity-0" />
              <Image data-desenho src="/img/desenho.png" alt="" fill sizes="30vh" className="object-cover" />
              <Image data-stencil src="/img/stencil.png" alt="" fill sizes="30vh" className="object-cover opacity-0" />
            </div>
            <p data-assinatura className="absolute right-5 bottom-3 font-script text-3xl whitespace-nowrap md:right-8 md:bottom-6 md:text-4xl">Ste</p>

            <div data-sessao className="absolute inset-0 z-10 overflow-hidden bg-night">
              <Image src="/img/sessao.webp" alt="A Ste tatuando uma cliente no estúdio" fill sizes="(min-width: 768px) 640px, 100vw" className="object-cover object-[50%_35%] grayscale" />
              <div data-agulha className="absolute right-3 bottom-3 w-24 overflow-hidden border border-paper/60 md:right-5 md:bottom-5 md:w-36">
                <Image src="/img/agulha.webp" alt="Detalhe da agulha desenhando uma folha" width={1200} height={2130} sizes="144px" className="h-auto w-full grayscale" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Versão sem movimento: os mesmos capítulos em sequência */}
      <div className="mx-auto hidden max-w-3xl flex-col gap-16 px-5 py-24 motion-reduce:flex">
        {capitulos.map((c) => (
          <div key={c.n}>
            <p className="text-xs tracking-[0.24em] text-graphite uppercase">capítulo {c.n}</p>
            <h2 className="mt-3 font-serif text-5xl font-light tracking-[0.08em] uppercase">{c.titulo}</h2>
            <p className="font-script text-4xl">{c.script}</p>
            <p className="mt-4 text-base leading-relaxed font-light">{c.texto}</p>
          </div>
        ))}
        <div className="relative mx-auto aspect-[800/2136] w-56">
          <Image src="/img/pele.webp" alt="Tatuagem floral fineline ao longo da coluna" fill sizes="224px" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
