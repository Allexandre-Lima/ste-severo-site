"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { gsap, useGSAP } from "./gsap";
import { porSlug, waLink } from "@/lib/trabalhos";

const regioes = ["braço", "antebraço", "ombro", "costas", "coluna", "costela", "perna", "pé ou tornozelo", "mão ou dedo", "nuca", "outra"];
const tamanhos = ["mini (até 5 cm)", "pequena (5 a 10 cm)", "média (10 a 20 cm)", "grande (mais de 20 cm)", "não sei ainda"];
const flashes: Record<string, string> = { libelula: "Libélula", "nossa-senhora": "Manto", "libelula-estrela": "Libélula e estrela", jardim: "Jardim vertical", "borboleta-peito": "Borboleta", borboleta: "Mini borboleta" };

// O ramo tem uma folha por etapa: cada etapa respondida desenha um trecho. No envio, o ramo está completo.
const ramo = [
  "M92 258 C 89 230, 92 210, 93 196",
  "M92 196 C 68 186, 54 168, 48 144 C 70 148, 86 166, 92 196 M93 196 C 95 180, 96 165, 94 150",
  "M94 150 C 116 136, 128 116, 132 92 C 112 100, 97 120, 94 150 M94 150 C 92 135, 91 120, 93 108",
  "M93 108 C 77 98, 68 84, 66 66 C 82 74, 91 90, 93 108 M93 108 C 94 90, 99 70, 103 58",
  "M103 58 C 117 50, 125 38, 127 22 C 113 28, 105 42, 103 58 M103 58 C 105 40, 107 24, 110 10",
];

type Dados = { ideia: string; regiao: string; tamanho: string; primeira: string; nome: string };

export default function Orcamento() {
  const qs = useSearchParams();
  const ref = porSlug(qs.get("ref") ?? "");
  const flash = flashes[qs.get("flash") ?? ""];
  const [etapa, setEtapa] = useState(0);
  const [dir, setDir] = useState<"in" | "back">("in");
  const [enviado, setEnviado] = useState(false);
  const [d, setD] = useState<Dados>({
    ideia: ref ? `Quero algo parecido com "${ref.titulo}".` : flash ? `Quero o flash "${flash}".` : "",
    regiao: "", tamanho: "", primeira: "", nome: "",
  });
  const root = useRef<HTMLDivElement>(null);
  const total = 5;

  // Desenha o trecho do ramo de cada etapa concluída
  useGSAP(
    () => {
      const feitas = enviado ? total : etapa;
      const trechos = gsap.utils.toArray<SVGPathElement>("[data-trecho]");
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        trechos.forEach((p, i) => gsap.to(p, { drawSVG: i < feitas ? "100%" : "0%", duration: 0.5, ease: "steOut", delay: Math.max(0, i - feitas + 1) * 0.05 }));
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        trechos.forEach((p, i) => gsap.set(p, { drawSVG: i < feitas ? "100%" : "0%" }));
      });
    },
    { scope: root, dependencies: [etapa, enviado] }
  );

  const pronto = [d.ideia.trim().length > 3, !!d.regiao, !!d.tamanho, !!d.primeira, d.nome.trim().length > 1][etapa];
  const ir = (n: number) => { setDir(n > etapa ? "in" : "back"); setEtapa(n); };

  const mensagem = () =>
    [
      `Oi, Ste! Meu nome é ${d.nome.trim()} e queria um orçamento ✧`,
      ``,
      `Ideia: ${d.ideia.trim()}`,
      `Região: ${d.regiao}`,
      `Tamanho: ${d.tamanho}`,
      `Primeira tattoo: ${d.primeira}`,
      ref ? `Referência: ${typeof window !== "undefined" ? window.location.origin : ""}/trabalhos/${ref.slug}` : "",
      ``,
      `Vou te mandar as minhas referências por aqui.`,
    ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");

  const enviar = () => {
    window.open(waLink(mensagem()), "_blank", "noopener");
    setEnviado(true);
  };

  const chips = (campo: "regiao" | "tamanho" | "primeira", opcoes: string[]) => (
    <div role="radiogroup" className="flex flex-wrap gap-2">
      {opcoes.map((o) => (
        <button key={o} type="button" role="radio" aria-checked={d[campo] === o} onClick={() => setD({ ...d, [campo]: o })}
          className="press min-h-11 border border-line px-4 text-sm text-graphite aria-checked:border-ink aria-checked:bg-ink aria-checked:text-paper">
          {o}
        </button>
      ))}
    </div>
  );

  const etapas = [
    { t: "Qual é a sua ideia?", s: "Conta do seu jeito: o que você imagina e o que ela significa pra você.", c: (
      <textarea value={d.ideia} onChange={(e) => setD({ ...d, ideia: e.target.value })} rows={5} autoFocus
        placeholder="ex.: um raminho de lavanda, que lembra a casa da minha avó"
        className="w-full resize-none border border-line bg-transparent p-4 text-base leading-relaxed font-light placeholder:text-graphite/60 focus:border-ink focus:outline-none focus-visible:outline-none" />
    ) },
    { t: "Em que lugar do corpo?", s: "Se ainda não sabe, escolha “outra” e a gente decide junto.", c: chips("regiao", regioes) },
    { t: "De que tamanho, mais ou menos?", s: "Só para eu ter uma ideia. O tamanho final a gente ajusta no desenho.", c: chips("tamanho", tamanhos) },
    { t: "É a sua primeira tattoo?", s: "Se for, eu te explico tudo com calma antes.", c: (
      <div className="flex flex-col gap-6">
        {chips("primeira", ["sim, a primeira", "não, já tenho"])}
        <p className="text-sm leading-relaxed text-graphite">Tem fotos de referência? Você manda direto no WhatsApp, na próxima etapa.</p>
      </div>
    ) },
    { t: "Como você se chama?", s: "É assim que eu vou te responder.", c: (
      <input value={d.nome} onChange={(e) => setD({ ...d, nome: e.target.value })} autoComplete="given-name" autoFocus placeholder="seu nome"
        className="min-h-14 w-full border-b border-line bg-transparent font-serif text-3xl font-light placeholder:text-graphite/50 focus:border-ink focus:outline-none focus-visible:outline-none" />
    ) },
  ];

  return (
    <div ref={root} className="grid gap-12 md:grid-cols-[minmax(0,1fr)_14rem] md:gap-20">
      <div className="min-h-[26rem]">
        {!enviado ? (
          <form onSubmit={(e) => { e.preventDefault(); if (!pronto) return; if (etapa < total - 1) ir(etapa + 1); else enviar(); }}>
            <p className="text-xs tracking-[0.24em] text-graphite uppercase" aria-live="polite">etapa {etapa + 1} de {total}</p>
            {(ref || flash) && etapa === 0 && <p className="mt-3 text-sm text-graphite">Referência: {ref ? ref.titulo : `flash ${flash}`}</p>}
            <fieldset key={etapa} className={`mt-6 ${dir === "in" ? "step-in" : "step-back"}`}>
              <legend className="font-serif text-[clamp(2rem,4.5vw,3.2rem)] leading-tight font-light">{etapas[etapa].t}</legend>
              <p className="mt-2 mb-8 max-w-md text-[15px] leading-relaxed font-light text-[#3a3835]">{etapas[etapa].s}</p>
              {etapas[etapa].c}
            </fieldset>
            <div className="mt-10 flex items-center gap-4">
              {etapa > 0 && <button type="button" onClick={() => ir(etapa - 1)} className="press min-h-12 px-2 text-sm text-graphite">voltar</button>}
              <button type="submit" disabled={!pronto}
                className="press press-dark inline-flex min-h-12 items-center bg-ink px-8 text-sm tracking-wide text-paper disabled:cursor-not-allowed disabled:opacity-35">
                {etapa < total - 1 ? "continuar" : "enviar no WhatsApp"}
              </button>
            </div>
          </form>
        ) : (
          <div className="step-in">
            <p className="text-xs tracking-[0.24em] text-graphite uppercase">pedido enviado</p>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4rem)] leading-none font-light tracking-[0.04em] uppercase">Sua ideia<br />já começou</h2>
            <ol className="mt-10 flex max-w-md flex-col gap-5 text-[15px] leading-relaxed font-light">
              <li><span className="mr-3 text-graphite">1</span>Eu leio com calma e te respondo no WhatsApp com o valor.</li>
              <li><span className="mr-3 text-graphite">2</span>Com o sinal, a sua data fica reservada.</li>
              <li><span className="mr-3 text-graphite">3</span>Perto do dia, te mando o desenho para ajustarmos juntas.</li>
            </ol>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href={waLink(mensagem())} target="_blank" rel="noreferrer" className="press press-light inline-flex min-h-12 items-center border border-ink px-7 text-sm tracking-wide">abrir o WhatsApp de novo</a>
              <Link href="/primeira-tattoo" className="link-line text-sm text-graphite">ler sobre cuidados</Link>
            </div>
          </div>
        )}
      </div>
      <div aria-hidden="true" className="hidden flex-col items-center md:flex">
        <svg viewBox="0 0 180 260" fill="none" stroke="#141414" strokeWidth="0.9" strokeLinecap="round" className="h-80 w-auto">
          {ramo.map((p, i) => <path key={i} data-trecho d={p} />)}
        </svg>
        <p className={`font-script text-5xl transition-opacity duration-500 ${enviado ? "opacity-100" : "opacity-0"}`}>Ste</p>
      </div>
    </div>
  );
}
