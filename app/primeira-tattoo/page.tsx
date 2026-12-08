import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Primeira tattoo: dúvidas",
  description: "Tattoo dói? Quanto custa? Como cuidar? Tudo o que você precisa saber antes da sua primeira tatuagem fineline.",
};

// Página sem espetáculo: leitura calma, acordeões rápidos. Valores marcados "a confirmar" dependem da Ste.
const grupos = [
  {
    titulo: "antes",
    itens: [
      { p: "Tattoo dói?", r: "Dói um pouco, mas o fineline usa agulhas finas e traço leve, então costuma ser bem tranquilo. Regiões com mais osso, como costela e coluna, sentem mais. A gente faz pausas sempre que você precisar." },
      { p: "Quanto custa?", r: "Depende do tamanho, da região e dos detalhes. Cada desenho é exclusivo, por isso o valor sai no orçamento. Valor mínimo: a confirmar com a Ste." },
      { p: "Como funciona o sinal?", r: "Para reservar a data, é pago um sinal que depois é descontado do valor da tattoo. Valor e regras de remarcação: a confirmar com a Ste." },
      { p: "Tem idade mínima?", r: "Tatuo a partir dos 18 anos, com documento com foto no dia da sessão." },
      { p: "Posso levar a minha ideia pronta?", r: "Pode e deve! Traga referências, fotos e a história por trás. Eu desenho do zero a partir delas, nunca copio a tattoo de outra pessoa." },
    ],
  },
  {
    titulo: "no dia",
    itens: [
      { p: "Como me preparo?", r: "Durma bem, coma antes de vir, beba água e evite álcool nas 24 horas anteriores. Venha com uma roupa que deixe a região livre." },
      { p: "Quanto tempo leva?", r: "Uma mini leva menos de uma hora. Peças grandes, como costas, podem levar uma sessão longa ou mais de uma." },
      { p: "Posso levar alguém?", r: "Pode levar uma pessoa para te acompanhar." },
    ],
  },
  {
    titulo: "depois",
    itens: [
      { p: "Como cuido da tattoo?", r: "Lave com sabonete neutro, seque com papel toalha e passe uma camada fina da pomada indicada. Eu passo todas as instruções por escrito no fim da sessão." },
      { p: "O que evitar?", r: "Sol, piscina, mar e coçar a região até cicatrizar, por cerca de 15 a 30 dias. Nada de arrancar as casquinhas." },
      { p: "E se precisar de retoque?", r: "Se depois de cicatrizada alguma linha falhar, a gente avalia e faz o retoque. Prazo e condições: a confirmar com a Ste." },
    ],
  },
];

export default function PrimeiraTattoo() {
  return (
    <main className="mx-auto max-w-3xl px-5 pt-28 pb-24 md:px-10 md:pt-36">
      <p className="text-xs tracking-[0.24em] text-graphite uppercase">dúvidas</p>
      <h1 className="mt-3 font-serif text-[clamp(2.6rem,6vw,5rem)] leading-none font-light tracking-[0.08em] uppercase">Primeira tattoo</h1>
      <p className="font-script text-[clamp(2rem,4vw,3.2rem)] leading-tight">respira, a gente vai junto</p>
      <p className="mt-6 max-w-lg text-[15px] leading-relaxed font-light text-[#3a3835] md:text-base">
        É normal ter medo e um monte de perguntas. Juntei aqui as que eu mais recebo. Se a sua não estiver aqui, me chama.
      </p>
      {grupos.map((g) => (
        <section key={g.titulo} aria-labelledby={`g-${g.titulo}`} className="mt-14">
          <h2 id={`g-${g.titulo}`} className="text-xs tracking-[0.24em] text-graphite uppercase">{g.titulo}</h2>
          <div className="mt-4 border-t border-line">
            {g.itens.map((it) => (
              <details key={it.p} className="border-b border-line">
                <summary className="flex min-h-16 items-center justify-between gap-6 py-4 font-serif text-2xl leading-snug font-light">
                  {it.p}
                  <span aria-hidden="true" className="acc-mark font-sans text-xl font-light">+</span>
                </summary>
                <div className="acc-body pb-6 text-[15px] leading-relaxed font-light text-[#3a3835] md:text-base">{it.r}</div>
              </details>
            ))}
          </div>
        </section>
      ))}
      <div className="mt-16 border-t border-line pt-10">
        <p className="font-serif text-2xl font-light">Ficou alguma dúvida?</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/orcamento" className="press press-dark inline-flex min-h-12 items-center bg-ink px-7 text-sm tracking-wide text-paper">quero um orçamento</Link>
          <Link href="/trabalhos?c=minis" className="press press-light inline-flex min-h-12 items-center border border-ink px-7 text-sm tracking-wide">ver minis para começar</Link>
        </div>
      </div>
    </main>
  );
}
