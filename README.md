# Ste Severo · prévia do site

Next.js 16.5 + Tailwind 4 + GSAP. Publicado na Vercel a cada push na `main`.

## Rodar no computador

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Páginas

| Rota | O que é |
| --- | --- |
| `/` | A história em capítulos: abertura, a ideia, o desenho, a sessão, a pele, outras histórias, depoimentos e o convite |
| `/trabalhos` | Portfólio com filtro por categoria (`?c=minis` abre já filtrado) |
| `/trabalhos/[slug]` | Um trabalho, com "quero algo assim" |
| `/disponiveis` | Flashes: o traço no papel e, ao tocar, na pele |
| `/sobre` | Sobre a Ste e o manifesto "cool girls only" |
| `/primeira-tattoo` | Dúvidas em acordeão |
| `/orcamento` | Formulário em 5 etapas que abre o WhatsApp com a mensagem pronta |

## O que ainda é provisório

- Fotos: vêm do Instagram. Trocar pelos originais em `public/img/trabalhos`.
- Textos de significado, depoimentos, "sobre" e valores das dúvidas: exemplos, marcados no código. A versão final vem da Ste.
- Flashes: traços tirados de trabalhos já feitos. Trocar pelos flashes reais.
- WhatsApp: sem número (`WHATSAPP` em `lib/trabalhos.ts`); hoje o link abre para escolher o contato.
- Endereço do estúdio: a confirmar (rodapé e dados de busca em `app/layout.tsx`).
