# Plano: Landing Page Barbearia Rota 66

**Data:** 2026-12-21 · **Versão:** 1.1 · **Status:** Aprovado — em execução
**Direção de arte:** Carvalho Comunicação · **Stack:** HTML + Tailwind CSS (estático) · **Deploy:** Vercel

> **v1.1 — Ajustes pré-execução aprovados pelo usuário:** (1) Tailwind compilado localmente, sem Play CDN no deploy; (2) specs de imagem da Fase 4 (16:9 hero, 4:5 galeria, alto contraste, sem texto/logo); (3) aviso visível de placeholders no checklist/terminal de deploy.

---

## 1. Visão geral

Criar do zero uma landing page autoral de página única para a **Barbearia Rota 66** (bairro Europa, Belo Horizonte/MG), focada em corte e barba. A página segue **apenas a arquitetura de conversão e o ritmo de seções** do site de referência (`premiumbarbearia.com.br`) — hero → pilares → serviços → prova social → ambiente → CTA → contato/FAQ → rodapé — com **identidade visual 100% original**: nada é copiado de textos, logos, marcas ou ativos do site de referência.

**Direção de arte:** editorial dark mode (`#0B0B0C` fundo, `#141416` superfícies), acento metálico quente `#C8A96A`, tipografia limpa de alto contraste, zero poluição visual, pouquíssimo texto sobre fotos.

**Decisões confirmadas com o usuário:**

| Decisão        | Escolha                                                     |
| -------------- | ----------------------------------------------------------- |
| Stack          | HTML + Tailwind CSS (sem framework, sem backend)            |
| Dados          | Dados reais + configuração editável em arquivo único        |
| Imagens        | Geradas por IA (estilo editorial dark, specs na Fase 4)     |
| Deploy         | Vercel (estático)                                           |
| Tailwind       | **Build local** (`@tailwindcss/cli`) — sem Play CDN (v1.1)  |
| Preços/duração | Placeholders provisórios claramente marcados                |
| Barbeiro       | Normandes                                                   |
| Avaliações     | Textos provisórios (pergunta em aberto → opção recomendada) |

---

## 2. Contexto e metas

### 2.1 Contexto

- Diretório de trabalho `G:\OpenCode\NORMANDES` está vazio (apenas `code.txt` com o briefing) — projeto greenfield, zero código existente.
- Não é repositório Git hoje.
- Conteúdo real disponível: endereço, telefone/WhatsApp, horários, Instagram, forma de pagamento e nota do Google (4,9 / 43 avaliações). **Faltam:** preços, durações, textos de avaliações (placeholders) — o nome do barbeiro (**Normandes**) já foi definido.

### 2.2 Metas (critérios de sucesso)

1. Página única estática, responsiva (360px → 1440px), acessível (WCAG AA em contraste, semântica, teclado, `prefers-reduced-motion`).
2. SEO local: title/description com "barbearia" + bairro + cidade, Open Graph, JSON-LD `HairSalon`/`LocalBusiness` + `aggregateRating` (4,9/43) + `OpeningHoursSpecification` + `FAQPage`.
3. Conversão: CTA único no hero, CTA por serviço, seletor **serviço + barbeiro** que monta mensagem pré-preenchida no WhatsApp (`wa.me/5531986707298`), botão fixo no mobile.
4. Dados editáveis em um único arquivo de configuração (`site.config.js`) — preço, duração, horários, telefone trocáveis sem tocar no markup.
5. **CSS compilado e versionado** (`assets/css/styles.css` gerado por build local) — página não depende de CDN de estilo em produção.
6. Deploy publicado na Vercel com URL funcionando.

### 2.3 Fora de escopo

- Backend, banco de dados, agenda/booking real, pagamento online.
- Copiar textos, logo, imagens ou marca do site de referência.
- Domínio próprio (futuro), analytics, múltiplas páginas.

---

## 3. Arquitetura atual

**Não existe código.** Estrutura alvo proposta:

```
G:\OpenCode\NORMANDES\
├── index.html              # Página única, seções demarcadas por comentários
├── site.config.js          # Fonte única de dados editáveis (telefone, serviços, barbeiros…)
├── package.json            # Scripts de build do Tailwind (devDependency única)
├── src/
│   └── input.css           # Fonte Tailwind: @import + @theme (tokens ink/surface/gold)
├── assets/
│   ├── css/styles.css      # CSS compilado (gerado — versionado, sem CDN)
│   ├── js/main.js          # Render de serviços, waLink(), reveal, botão fixo, JSON-LD
│   └── img/                # 5 imagens IA (hero 16:9, galeria 4:5)
├── DEPLOY-CHECKLIST.md     # Checklist de entrega com aviso dos 2 placeholders
├── vercel.json             # Headers/cache básicos
├── plans/                  # Este plano e versões futuras
└── code.txt                # Briefing original (manter)
```

**Decisões de arquitetura:**

- **Seções em um único `index.html`** com marcadores `<!-- § hero -->`… em vez de `partials/` incluídos: sem renderizador de partials, HTML parcial não carrega; o benefício de "modular" aqui é organizacional. Cada bloco de seção é extraível 1:1 num componente React/Next.js no futuro.
- **`site.config.js` como fonte única da verdade:** o HTML traz os valores padrão escritos estáticamente (SEO e fallback sem JS funcionam); ao carregar, `main.js` aplica os valores do config no DOM (spans com `data-config="…"`) e **regenera o JSON-LD** — trocar um preço no config atualiza página e dados estruturados sem duplicação.
- **Tailwind compilado localmente** com `@tailwindcss/cli` (v4, `@theme` com tokens `--color-ink`/`--color-surface`/`--color-gold`): `npm run build` gera `assets/css/styles.css` minificado e versionado. **Sem Play CDN** (v1.1 — o Play CDN exige JS em runtime e a própria documentação do Tailwind o desaconselha para produção; tende a gerar alertas de oportunidade no Lighthouse). Fallback documentado: se o build local indisponível em algum ambiente, o CDN pode ser usado apenas em preview, nunca no deploy final.
- **WhatsApp sem API:** links `https://wa.me/5531986707298?text=<urlencoded>` — funciona sem backend.

---

## 4. Fases de implementação

Cada fase termina em uma verificação independente. A Fase 4 (imagens) roda em paralelo às Fases 1–2.

### Fase 0 — Fundação (bloqueia todas as outras)

- [ ] **0.1** Criar estrutura de pastas e arquivos (`index.html`, `site.config.js`, `src/input.css`, `package.json`, `assets/css|js|img`, `vercel.json`, `DEPLOY-CHECKLIST.md`).
- [ ] **0.2** Escrever `site.config.js` com **dados reais**: nome, WhatsApp `5531986707298` (exibição `(31) 98670-7298`), endereço `Rua Haia, 15 — Europa, Belo Horizonte - MG, 31620-560`, horários (ter–sex 9h–19h, sáb 9h–18h, dom/seg fechado), Instagram `@barbearia_rota_66`, nota `4.9/43`, pagamentos (crédito, débito, NFC), barbeiros `["Normandes", "Qualquer barbeiro"]`, serviços com **placeholder marcado** `«PREÇO A DEFINIR»` e duração provisória (Corte 45min · Barba com toalha quente 30min · Combo 60min), 3 depoimentos provisórios marcados.
- [ ] **0.3** Toolchain: `package.json` com `@tailwindcss/cli`, scripts `build`/`watch`; `src/input.css` com `@import "tailwindcss"`, `@source` e `@theme` (tokens de cor + fontes).
- [ ] **0.4** Esqueleto do `index.html`: `<head>` com title/description local, meta OG/Twitter, Google Fonts (Archivo display + Inter corpo), link ao CSS compilado, skip-link, landmarks.
- **Verificação 0:** `npm run build` gera CSS sem erros; página carrega no browser com aparência dark (sem JS de estilo externo).

### Fase 1 — Seções (markup semântico + conteúdo autoral)

- [ ] **1.1 Hero:** headline curta autoral (copywriting próprio), subtítulo de 1 linha, **CTA único** dourado para WhatsApp, imagem de fundo editorial dark (16:9), header sticky sutil com âncoras mínimas.
- [ ] **1.2 Serviços:** 3 cards (Corte · Barba com toalha quente · Combo Corte + Barba) com duração/preço ligados ao config (`data-config`), CTA "Agendar" por card que pré-preenche o serviço.
- [ ] **1.3 Pilares:** técnica, higiene, pontualidade — 3 itens com SVG inline minimalista, sem fotos.
- [ ] **1.4 Bastidores:** grid limpo de 4 imagens IA (4:5, `loading="lazy"`, alt descritivo), pouquíssimo texto.
- [ ] **1.5 Avaliações:** nota 4,9 ★ (43 avaliações) + 3 depoimentos provisórios (comentário HTML `PLACEHOLDER`) + link "Ver no Google Maps".
- [ ] **1.6 Localização:** endereço, horários (com nota "confirme pelo WhatsApp"), iframe do Google Maps com `loading="lazy"`, formas de pagamento, observação de acessibilidade.
- [ ] **1.7 FAQ:** 5 perguntas curtas em `<details>` acessível (agendamento/encaixes, pagamentos, atendimento infantil, horários, como chegar) — mesmas respostas alimentam o JSON-LD `FAQPage`.
- [ ] **1.8 CTA final + rodapé:** bloco de conversão com seletor de serviço + barbeiro, dados de contato, Instagram, direitos.
- **Verificação 1:** todas as 6 seções do briefing presentes; nenhum texto copiado do site de referência (revisão literal); hierarquia `h1` único → `h2` por seção.

### Fase 2 — Interações e conversão

- [ ] **2.1** `main.js`: `waLink(servico, barbeiro)` monta `wa.me` com mensagem URL-encoded contendo serviço + barbeiro + pedido de horário; cards e seletor alimentam os CTAs; aplica `site.config.js` no DOM e regenera JSON-LD.
- [ ] **2.2** Botão fixo mobile: barra inferior `fixed` com `safe-area-inset`, exibida só após o hero (não cobre o CTA principal), `md:hidden`.
- [ ] **2.3** Micro-interações: reveal on scroll desligado sob `prefers-reduced-motion`, hover dourado, focus rings visíveis.
- **Verificação 2:** clicar em cada CTA abre WhatsApp com texto correto (teste manual dos 3 serviços × 2 barbeiros); com JS desabilitado a página continua legível e com CTAs apontando para o link genérico.

### Fase 3 — Acessibilidade, SEO local e qualidade

- [ ] **3.1** SEO: title/description local ("barbearia no bairro Europa, Belo Horizonte"), OG/Twitter, favicon simples, JSON-LD `HairSalon` (endereço, horários, `aggregateRating` 4.9/43, `hasOfferCatalog` dos serviços) + `FAQPage`.
- [ ] **3.2** Acessibilidade: contraste AA (ouro `#C8A96A` sobre `#0B0B0C`), navegação por teclado, `aria-label`s, alt text, um `h1`.
- [ ] **3.3** Responsividade: mobile-first 360 → 1440, sem overflow horizontal, tipografia fluida.
- [ ] **3.4** Build final (`npm run build`), revisão de código com subagente `code-reviewer`; correção de achados CRITICAL/HIGH.
- **Verificação 3:** Lighthouse (SEO ≥ 90, Acessibilidade ≥ 90, Performance ≥ 90 no mobile) **sem alertas de CDN de estilo**; HTML válido; relatório final.

### Fase 4 — Imagens (paralelo às Fases 1–2)

- [ ] **4.1** Gerar 5 imagens IA com `generate_image` salvas em `assets/img/`, **specs obrigatórias (v1.1):**
  - **Hero:** proporção **16:9**, resolução 2K.
  - **Galeria (4 imagens):** proporção **4:5**.
  - **Iluminação:** escura, alto contraste, cores do ambiente batendo com `#0B0B0C`/`#141416` e acento quente `#C8A96A`.
  - **Zero texto, zero logo, zero marca d'água** gerados dentro das fotos (prompt deve proibir explicitamente).
  - Conteúdo: (1) interior/ambiente para hero, (2) detalhe de mãos/ferramentas, (3) toalha quente/barba, (4) estação de trabalho, (5) detalhe de ambiente/textura.
- [ ] **4.2** Revisar coerência com a direção de arte; regenerar o que falhar; otimizar peso.
- **Verificação 4:** 5 imagens aprovadas com proporção correta e sem texto embutido; `loading="lazy"` em todas menos a do hero.

### Fase 5 — Deploy na Vercel

- [ ] **5.0** **AVISO VISÍVEL (v1.1):** antes de qualquer deploy, exibir no terminal e conferir no `DEPLOY-CHECKLIST.md` os **2 placeholders que precisam ser trocados antes da entrega ao cliente: (a) preços/durações dos serviços e (b) textos reais das avaliações do Google.**
- [ ] **5.1** `git init`, `.gitignore` (ignora `node_modules`), commit inicial (mensagem convencional `feat: landing page barbearia rota 66`).
- [ ] **5.2** Publicar: caminho primário `npx vercel --prod` (Vercel CLI); alternativa documentada: push para GitHub + import no painel Vercel.
- [ ] **5.3** Smoke test na URL publicada: CTAs, responsividade, JSON-LD (Rich Results Test), Lighthouse na produção.
- **Verificação 5:** URL Vercel respondendo 200, todos os CTAs de WhatsApp funcionando em dispositivo móvel real, checklist de placeholders confirmado.

---

## 5. Estratégia de teste

| #   | Verificação              | Como                                                           | Aceitação                                            |
| --- | ------------------------ | -------------------------------------------------------------- | ---------------------------------------------------- |
| T0  | Build do CSS             | `npm run build`                                                | gera `assets/css/styles.css` sem erros               |
| T1  | HTML válido              | `npx html-validate index.html`                                 | zero erros                                           |
| T2  | Console limpo            | DevTools em 3 viewports (360/768/1440)                         | zero erros/warnings                                  |
| T3  | Links WhatsApp           | clicar nos CTAs (3 serviços × "Normandes"/"Qualquer barbeiro") | texto pré-preenchido correto, número `5531986707298` |
| T4  | Fallback sem JS          | desabilitar JS no DevTools                                     | conteúdo legível, CTAs genéricos funcionando         |
| T5  | Acessibilidade           | navegação só por teclado + axe/Lighthouse                      | foco visível, sem armadilha, contraste AA            |
| T6  | `prefers-reduced-motion` | ativar preferência no SO                                       | sem animação de reveal                               |
| T7  | SEO local                | Rich Results Test + Lighthouse mobile                          | JSON-LD válido, scores ≥ 90, **sem alerta de CDN**   |
| T8  | Revisão de código        | subagente `code-reviewer`                                      | zero achados CRITICAL/HIGH                           |
| T9  | Segurança                | varredura de segredos no diff; links externos                  | nenhum segredo, `target=_blank` com `noopener`       |
| T10 | Produção                 | smoke test na URL Vercel                                       | 200 + CTAs ok em mobile + checklist confirmado       |

---

## 6. Análise de riscos

| Risco                                                                                          | Sev.      | Mitigação                                                                                                                         |
| ---------------------------------------------------------------------------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Preços/duração e textos de avaliação são placeholders — página publicada com «PREÇO A DEFINIR» | **Média** | Placeholders marcados no config e em comentário HTML; **etapa 5.0 obriga aviso no terminal + checklist assinado antes do deploy** |
| Imagens IA fora das specs (proporção/texto embutido)                                           | **Média** | Specs fixadas na Fase 4 (16:9/4:5, alto contraste, proibição de texto/logo); revisão e regeneração antes de fechar a fase         |
| Cópia acidental do site de referência                                                          | Média     | Todo texto é autoral; referência usada apenas como mapa de seções (já extraído na §3)                                             |
| Build local do Tailwind quebrar em ambiente sem Node                                           | Baixa     | `package.json` com devDependency fixada; fallback: pré-gerar e versionar o CSS (já é o artefato final)                            |
| Embed do Google Maps pesado                                                                    | Baixa     | `loading="lazy"` + link "Abrir rota" como alternativa                                                                             |
| Erro de formato do número no `wa.me`                                                           | Baixa     | Número centralizado uma única vez no config; teste T3 cobre                                                                       |
| Nota 4,9/43 desatualizar                                                                       | Baixa     | Dado centralizado no config                                                                                                       |

---

## 7. Trabalho futuro (fora do escopo agora)

1. Migração para Next.js/React (seções já mapeadas 1:1 em componentes).
2. Fotos reais da barbearia substituindo as IA.
3. Domínio próprio + Google Business Profile vinculado.
4. Analytics (Plausible/GA4) e testes A/B de copy do hero.
5. Serviços extras no cardápio: sobrancelha, bigode, atendimento infantil (já atendidos — só adicionar linhas no config).
6. Agenda integrada (Calendly/WhatsApp Business API).

---

## 8. Perguntas abertas e premissas

**Premissas assumidas (diga se discorda):**

1. **Avaliações:** você não respondeu — assumi 3 textos provisórios em PT-BR com nota real 4,9 (43), marcados para substituição. Se tiver os textos reais do Google, me envie antes do deploy.
2. **Preços:** placeholders «PREÇO A DEFINIR» com durações provisórias (45/30/60 min) — me envie os valores reais quando os tiver.
3. **Sobrancelha/bigode/crianças:** o briefing pede 3 serviços no cardápio; o config suporta adicionar mais linhas sem tocar no markup (futuro).
4. **Mapa:** iframe do Google Maps por busca do endereço (sem API key).
5. **Deploy:** Vercel CLI (`npx vercel --prod`) como caminho primário; GitHub/Netlify ficam como alternativa documentada.
6. **Tailwind:** build local obrigatório no deploy final; Play CDN só seria aceitável em preview (v1.1).

---

## 9. Versionamento do plano

- `plans/2026-12-21-barbearia-rota-66-landing.md` — **v1.1** (atual): ajustes pré-execução aprovados — build local do Tailwind, specs de imagem, aviso de placeholders no deploy.
- v1.0 — versão original aprovada pelo usuário.
- Alterações relevantes durante a execução → bump de versão com data e motivo.
