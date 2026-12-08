import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FotoRevela from "@/components/FotoRevela";
import { categorias, porSlug, trabalhos } from "@/lib/trabalhos";

export function generateStaticParams() {
  return trabalhos.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = porSlug((await params).slug);
  if (!t) return {};
  return { title: `${t.titulo}, tatuagem fineline no ${t.regiao}`, description: `${t.linha} Tatuagem fineline feita pela Ste Severo em Curitiba.` };
}

export default async function TrabalhoPage({ params }: { params: Promise<{ slug: string }> }) {
  const t = porSlug((await params).slug);
  if (!t) notFound();
  const i = trabalhos.indexOf(t);
  const anterior = trabalhos[(i - 1 + trabalhos.length) % trabalhos.length];
  const proximo = trabalhos[(i + 1) % trabalhos.length];
  const parecidos = trabalhos.filter((x) => x.categoria === t.categoria && x.slug !== t.slug).slice(0, 3);
  const cat = categorias.find((c) => c.id === t.categoria)!.nome;

  return (
    <main className="mx-auto max-w-7xl px-5 pt-24 pb-24 md:px-10 md:pt-32">
      <Link href="/trabalhos" className="link-line text-sm text-graphite">← todos os trabalhos</Link>
      <div className="mt-6 grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-16">
        <FotoRevela className="relative aspect-[4/5] overflow-hidden bg-line md:sticky md:top-24 md:self-start">
          <Image src={t.img} alt={`${t.titulo}, tatuagem fineline no ${t.regiao}`} fill priority sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
        </FotoRevela>
        <div className="md:pt-10">
          <p className="text-xs tracking-[0.24em] text-graphite uppercase">{cat}</p>
          <h1 className="mt-3 font-serif text-[clamp(2.4rem,5vw,4.2rem)] leading-none font-light tracking-[0.06em] uppercase">{t.titulo}</h1>
          <p className="mt-6 max-w-md font-serif text-2xl leading-snug font-light italic">“{t.linha}”</p>
          <dl className="mt-10 grid max-w-md grid-cols-2 gap-y-4 border-t border-line pt-6 text-sm">
            <dt className="text-graphite">região</dt><dd>{t.regiao}</dd>
            <dt className="text-graphite">estilo</dt><dd>fineline, {cat}</dd>
            <dt className="text-graphite">onde</dt><dd>Curitiba</dd>
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={`/orcamento?ref=${t.slug}`} className="press press-dark inline-flex min-h-12 items-center bg-ink px-7 text-sm tracking-wide text-paper">quero algo assim</Link>
            <Link href="/primeira-tattoo" className="press press-light inline-flex min-h-12 items-center border border-ink px-7 text-sm tracking-wide">dúvidas antes de marcar</Link>
          </div>
          <nav aria-label="navegar entre trabalhos" className="mt-14 flex justify-between gap-4 border-t border-line pt-6 text-sm">
            <Link href={`/trabalhos/${anterior.slug}`} className="link-line text-graphite">← {anterior.titulo}</Link>
            <Link href={`/trabalhos/${proximo.slug}`} className="link-line text-right text-graphite">{proximo.titulo} →</Link>
          </nav>
        </div>
      </div>

      {parecidos.length > 0 && (
        <section aria-labelledby="parecidos" className="mt-24 border-t border-line pt-12">
          <h2 id="parecidos" className="text-xs tracking-[0.24em] text-graphite uppercase">mais {cat}</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
            {parecidos.map((p) => (
              <li key={p.slug}>
                <Link href={`/trabalhos/${p.slug}`} className="tone block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-line">
                    <Image src={p.img} alt={`${p.titulo}, tatuagem fineline`} fill sizes="(min-width: 768px) 30vw, 50vw" className="object-cover grayscale" />
                  </div>
                  <p className="mt-3 font-serif text-lg font-light tracking-[0.04em] uppercase">{p.titulo}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
