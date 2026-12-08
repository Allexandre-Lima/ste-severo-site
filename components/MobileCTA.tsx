"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Botão principal fixo no celular. Some na própria página de orçamento.
export default function MobileCTA() {
  const path = usePathname();
  if (path.startsWith("/orcamento")) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 p-3 backdrop-blur-sm lg:hidden">
      <Link href="/orcamento" className="press flex min-h-12 w-full items-center justify-center bg-ink text-sm tracking-wide text-paper">
        quero um orçamento
      </Link>
    </div>
  );
}
