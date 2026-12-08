// Depoimentos de exemplo. Na versão final vêm do destaque "feedbacks", com permissão de cada cliente.
const itens = [
  { texto: "Eu estava com medo de doer e ela explicou tudo com calma. Saí apaixonada.", quem: "cliente da primeira tattoo", peca: "raminho no antebraço" },
  { texto: "Levei uma ideia meio confusa e ela transformou num desenho que parece que sempre foi meu.", quem: "cliente", peca: "floral nas costas" },
  { texto: "O traço é delicado de verdade. Cicatrizou lindo.", quem: "cliente", peca: "homenagem à família" },
];

export default function Depoimentos() {
  return (
    <section aria-labelledby="depo" className="bg-night text-paper">
      <div className="mx-auto max-w-6xl px-5 py-24 md:px-10 md:py-32">
        <h2 id="depo" className="text-xs tracking-[0.24em] text-paper/60 uppercase">quem já tatuou</h2>
        <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10">
          {itens.map((d, i) => (
            <figure key={i} className="border-t border-paper/15 pt-8">
              <blockquote className="font-serif text-2xl leading-snug font-light">“{d.texto}”</blockquote>
              <figcaption className="mt-6 text-xs tracking-[0.2em] text-paper/50 uppercase">{d.quem} · {d.peca}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-12 text-xs text-paper/35">Textos de exemplo para a prévia.</p>
      </div>
    </section>
  );
}
