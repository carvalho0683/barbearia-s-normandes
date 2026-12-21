# 🚨 DEPLOY-CHECKLIST — Barbearia Rota 66

> **AVISO VISÍVEL — LEIA ANTES DE QUALQUER DEPLOY OU ENTREGA AO CLIENTE**
>
> Existem **2 PLACEHOLDERS** que **precisam ser trocados** antes de publicar
> ou entregar a página ao cliente. Se forem publicados como estão, o cliente
> verá «PREÇO A DEFINIR» nos cards de serviço e textos genéricos de avaliação.

---

## ✅ Placeholders obrigatórios

### 1. Preços e duração dos serviços

**Arquivo:** `site.config.js` → bloco `servicos`

| Serviço                 | Campo     | Valor atual (PLACEHOLDER)         |
| ----------------------- | --------- | --------------------------------- |
| Corte                   | `preco`   | `«PREÇO A DEFINIR»`               |
| Corte                   | `duracao` | `45 min` (provisório — confirmar) |
| Barba com toalha quente | `preco`   | `«PREÇO A DEFINIR»`               |
| Barba com toalha quente | `duracao` | `30 min` (provisório — confirmar) |
| Combo Corte + Barba     | `preco`   | `«PREÇO A DEFINIR»`               |
| Combo Corte + Barba     | `duracao` | `60 min` (provisório — confirmar) |

**Como trocar:** edite os valores em `site.config.js` e execute `npm run build` (o CSS não muda, mas o JSON-LD regenera sozinho ao carregar a página).

### 2. Textos reais das avaliações do Google

**Arquivo:** `site.config.js` → bloco `depoimentos` **E** `index.html` → seção `§ avaliacoes`

Os 3 depoimentos atuais são **provisórios** (`"Cliente Rota 66"`). Substitua pelos textos reais das avaliações do Google (nota 4,9 · 43 avaliações).

**Como trocar:**

1. Atualize `depoimentos` em `site.config.js`.
2. Atualize os 3 `<blockquote>` na seção `§ avaliacoes` do `index.html` (o conteúdo estático é o que aparece sem JS e no SEO).

---

## ✅ Checklist técnico antes do `npx vercel --prod`

- [ ] `npm run build` executado sem erros (gera `assets/css/styles.css`)
- [ ] Placeholder 1 (preços/duração) **substituído** por valores reais
- [ ] Placeholder 2 (avaliações) **substituído** por textos reais
- [ ] Número do WhatsApp conferido: `(31) 98670-7298` → `5531986707298`
- [ ] Endereço e horários conferidos com o cliente
- [ ] Teste dos CTAs de WhatsApp (3 serviços × barbeiro) em celular real
- [ ] Lighthouse mobile: SEO ≥ 90, Acessibilidade ≥ 90, Performance ≥ 90
- [ ] HTML válido (zero erros)
- [ ] Console do navegador sem erros em 360/768/1440 px
- [ ] Fallback sem JS: página legível, CTAs apontam para link genérico
- [ ] `git status` limpo (nenhum segredo, nenhum arquivo temporário)

---

## 📦 Deploy

```bash
# 1. Build final
npm run build

# 2. (Opcional) checagem rápida
npx html-validate index.html

# 3. Deploy Vercel
npx vercel --prod
```

**Alternativa:** push para GitHub → importar repositório no painel Vercel (build command: `npm run build`, output: `.`).

---

_Atualizado em: 2026-12-21 · Plano v1.1_
