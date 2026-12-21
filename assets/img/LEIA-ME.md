# assets/img — Fotos reais da Barbearia Rota 66

A página está usando **placeholders CSS** (gradiente editorial + ícone dourado)
enquanto não houver fotos reais. Nenhum arquivo é obrigatório: a página funciona
sem imagens.

## Para trocar por fotos reais

Coloque os arquivos abaixo nesta pasta e edite o `index.html` no bloco marcado
com `PLACEHOLDER FOTO REAL`:

| Arquivo esperado          | Proporção                 | Onde entra                                                                                     |
| ------------------------- | ------------------------- | ---------------------------------------------------------------------------------------------- |
| `hero.jpg`                | **16:9** (ex.: 1920×1080) | seção `§ hero` — substituir a `<div class="ph-hero">` pela `<img>` indicada no comentário      |
| `detalhe-ferramentas.jpg` | **4:5** (ex.: 1024×1280)  | grid `§ bastidores` — substituir o `<div class="ph-tile">` pela `<img>` indicada no comentário |
| `toalha-quente.jpg`       | **4:5**                   | idem                                                                                           |
| `estacao-trabalho.jpg`    | **4:5**                   | idem                                                                                           |
| `ambiente.jpg`            | **4:5**                   | idem                                                                                           |

## Direção de arte das fotos

- Iluminação **escura, alto contraste** — paredes quase pretas (`#0B0B0C`),
  superfícies carvão (`#141416`), acento metálico quente (`#C8A96A`).
- **Zero texto, zero logo, zero marca d'água** nas imagens.
- Sem pessoas identificáveis sem autorização (usar enquadramentos de mãos,
  ferramentas e ambiente).

Depois de adicionar as fotos: `npm run build` não é necessário (CSS já pronto),
apenas validar o HTML e revisar no browser.
