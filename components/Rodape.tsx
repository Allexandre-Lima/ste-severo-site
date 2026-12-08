import Link from "next/link";

export default function Rodape() {
  return (
    <footer className="bg-night pb-28 text-paper lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-10 md:py-20">
        <div>
          <p className="font-serif text-2xl tracking-[0.32em] uppercase">Ste Severo</p>
          <p className="mt-2 font-script text-3xl text-paper/80">linhas suaves, significado intenso</p>
          <p className="mt-6 max-w-xs text-sm leading-relaxed font-light text-paper/60">Tatuagem fineline e botânica em Curitiba. Atendimento com hora marcada.</p>
        </div>
        <nav aria-label="rodapé" className="flex flex-col gap-3 text-sm text-paper/70">
          <Link href="/trabalhos" className="link-line w-fit">trabalhos</Link>
          <Link href="/disponiveis" className="link-line w-fit">disponíveis</Link>
          <Link href="/primeira-tattoo" className="link-line w-fit">primeira tattoo</Link>
          <Link href="/sobre" className="link-line w-fit">sobre a Ste</Link>
          <Link href="/orcamento" className="link-line w-fit text-paper">quero um orçamento</Link>
        </nav>
        <div className="flex flex-col gap-3 text-sm text-paper/70">
          <p>Curitiba, PR</p>
          <p className="text-paper/40">endereço do estúdio a confirmar</p>
          <a href="https://www.instagram.com/stestattoo/" target="_blank" rel="noreferrer" className="link-line w-fit">@stestattoo</a>
        </div>
      </div>
      <div className="mx-auto max-w-7xl border-t border-paper/10 px-5 py-6 text-xs text-paper/40 md:px-10">
        Prévia para avaliação · fotos do Instagram da Ste, provisórias
      </div>
    </footer>
  );
}
