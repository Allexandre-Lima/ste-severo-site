# Site Ste Severo — protótipo da narrativa "o fio da ideia à pele"

Este protótipo cobre a **abertura** e os **capítulos 02 a 04** (o desenho, a sessão, a pele).

## Como rodar

Precisa do Node.js 20 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:3000 e role a página devagar.

## Onde está cada coisa

- `components/Abertura.tsx` — capítulo 0: o ramo se desenha e o título entra (timeline GSAP, roda uma vez; na segunda visita é mais curta).
- `components/Fio.tsx` — o fio que liga a abertura à jornada, desenhado pela rolagem.
- `components/Jornada.tsx` — capítulos 02 a 04 numa cena fixa controlada pela rolagem (ScrollTrigger com pin e scrub).
- `components/gsap.ts` — registro dos plugins e das curvas do Emil (`steOut`, `steInOut`).
- `app/globals.css` — tokens de cor, fontes e curvas.
- `public/img/` — imagens provisórias do Instagram. `desenho.png` e `stencil.png` foram extraídos da própria foto final da tatuagem.

## Movimento reduzido

Com "reduzir movimento" ligado no sistema, a abertura aparece sem animação e a jornada vira uma sequência simples de textos e a foto final.
