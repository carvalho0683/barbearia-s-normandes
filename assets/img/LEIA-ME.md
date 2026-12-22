# assets/img — Fotos da Barbearia Rota 66

Fotos reais fornecidas pelo cliente (21/12/2026) — todas em uso na página.

| Arquivo          | Uso na página                         | Dimensões |
| ---------------- | ------------------------------------- | --------- |
| `1.webp`         | Fundo do hero (§ hero)                | 329×510   |
| `normandes.webp` | Galeria 4:5 — Normandes cortando      | 287×510   |
| `3.webp`         | Galeria 4:5 — cliente com fade + logo | 287×510   |
| `5.webp`         | Galeria 4:5 — balcão Jack Daniels     | 287×510   |
| `2.webp`         | Galeria 4:5 — prateleira de produtos  | 386×510   |
| `4.webp`         | Reserva (close do corte fade)         | 368×510   |

## Observações

- As fotos são **retrato com 510px de altura**. No hero (full-bleed) a foto
  `1.webp` é ampliada — o overlay escuro (`opacity-45` + gradiente) compensa,
  mas uma foto horizontal em resolução maior (≥1600px) deixaria o hero nítido.
- `normandes.webp` está pronta para uso futuro (ex.: seção "Equipe").
- Para trocar uma foto: substitua o arquivo mantendo o nome, ou atualize o
  `src`/`width`/`height`/`alt` no `index.html` (blocos marcados nas seções
  § hero e § bastidores). Não é preciso `npm run build`.

## Imagens públicas (web) — `assets/img/web/`

Fotos públicas do **Unsplash** (licença livre para uso comercial, sem
atribuição obrigatória), baixadas para dar volume visual no estilo da
referência do segmento:

| Arquivo               | Uso na página                          | Dimensões | Origem (Unsplash)                |
| --------------------- | -------------------------------------- | --------- | -------------------------------- |
| `ferramentas.jpg`     | § pilares — coluna visual (2 col)      | 1400×933  | photo-1621605815971-fbc98d665033 |
| `barba-tesoura.jpg`   | § experiência — faixa full-bleed       | 1600×1067 | photo-1503951914875-452162b0f3f1 |
| `tijolo-cadeiras.jpg` | § agendar — fundo do CTA final         | 1800×1196 | photo-1585747860715-2ba37e788b70 |
| `salon-dourado.jpg`   | Reserva (salão vintage em tom dourado) | 1800×2691 | photo-1773904215697-e6c21fc27ac2 |

> Para trocar: substitua o arquivo mantendo o nome (ou atualize `src`/
> `width`/`height` no `index.html`). Não é preciso `npm run build`.

## Fora do Git/deploy

`video barrbearia.html` e `video barrbearia_files/` estão no `.gitignore`
(material de trabalho do cliente — não vai ao repositório nem à Vercel).
