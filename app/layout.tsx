import type { Metadata } from "next";
import { Cormorant_Garamond, Pinyon_Script, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import MobileCTA from "@/components/MobileCTA";
import Rodape from "@/components/Rodape";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"], variable: "--font-cormorant" });
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-pinyon" });
const manrope = Manrope({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: { default: "Ste Severo | Tatuagem fineline e botânica em Curitiba", template: "%s | Ste Severo, fineline em Curitiba" },
  description: "Linhas suaves, significado intenso. Tatuagens fineline delicadas e autorais em Curitiba.",
};

// Marca o documento antes da pintura quando a pessoa aceita movimento,
// para que os elementos da abertura comecem escondidos sem piscar.
// Dados de negócio local para a busca (endereço e telefone entram quando a Ste confirmar)
const negocio = {
  "@context": "https://schema.org",
  "@type": "TattooParlor",
  name: "Ste Severo Tattoo",
  description: "Tatuagem fineline e botânica em Curitiba.",
  address: { "@type": "PostalAddress", addressLocality: "Curitiba", addressRegion: "PR", addressCountry: "BR" },
  sameAs: ["https://www.instagram.com/stestattoo/"],
};

const motionFlag = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${pinyon.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(negocio) }} />
      </head>
      <body>
        <Header />
        {children}
        <Rodape />
        <MobileCTA />
      </body>
    </html>
  );
}
