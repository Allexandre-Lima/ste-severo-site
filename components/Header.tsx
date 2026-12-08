export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-paper/85 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-10">
        <a href="#inicio" className="font-serif text-lg tracking-[0.32em] uppercase">Ste Severo</a>
        <nav className="hidden items-center gap-8 text-sm md:flex">
          <a href="#jornada" className="text-graphite hover:text-ink">a jornada</a>
          <a href="#fim" className="text-graphite hover:text-ink">trabalhos</a>
          <a href="#fim" className="press press-dark inline-flex min-h-11 items-center bg-ink px-5 tracking-wide text-paper">quero um orçamento</a>
        </nav>
      </div>
    </header>
  );
}
