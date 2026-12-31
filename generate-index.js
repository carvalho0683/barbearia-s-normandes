const fs = require("fs");

// Load site config
const configContent = fs.readFileSync(
  "G:\\OpenCode\\NORMANDES\\site.config.js",
  "utf8",
);
const configMatch = configContent.match(
  /window\.SITE_CONFIG\s*=\s*({[\s\S]*?});/,
);
if (!configMatch) throw new Error("Config not found");
const cfg = eval("(" + configMatch[1] + ")");

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escAttr(s) {
  return esc(s).replace(/'/g, "&#39;");
}

// Generate services HTML
function genServices() {
  return cfg.servicos
    .map(
      (s) => `
          <article
            class="reveal flex flex-col border border-white/10 bg-surface p-8 transition-colors hover:border-gold/50"
            data-servico="${s.id}"
          >
            <h3 class="text-2xl text-bone">${esc(s.nome)}</h3>
            <dl
              class="mt-6 flex items-baseline justify-between border-t border-white/10 pt-4"
            >
              <dt class="text-xs tracking-widest text-mist uppercase">
                Duração
              </dt>
              <dd
                class="font-display font-bold text-bone"
                data-config="servico-${s.id}-duracao"
              >
                ${esc(s.duracao)}
              </dd>
            </dl>
            <p
              class="mt-4 text-sm text-mist leading-relaxed"
              data-config="servico-${s.id}-textoApoio"
            ></p>
            <a
              href="https://wa.me/${cfg.whatsapp.numero}"
              data-wa-servico="${s.id}"
              class="btn-gold mt-6 w-full"
              >Agendar ${esc(s.nome.toLowerCase().replace("combo corte + barba", "combo").replace("barba com toalha quente", "barba"))}</a
            >
          </article>
`,
    )
    .join("");
}

// Generate cosmeticos HTML
function genCosmeticos() {
  return cfg.cosmeticos
    .map(
      (c) => `
          <article class="reveal rule-gold bg-surface p-6">
            <h3 class="text-lg text-bone">${esc(c.nome)}</h3>
            <p class="mt-2 text-sm text-mist leading-relaxed" data-config="cosmetico-${escAttr(c.nome)}-textoApoio"></p>
          </article>
`,
    )
    .join("");
}

// Generate depoimentos HTML
function genDepoimentos() {
  return cfg.depoimentos
    .map(
      (d) => `
          <blockquote class="reveal rule-gold bg-surface p-6">
            <p class="text-bone">
              "${esc(d.texto)}"
            </p>
            <footer class="mt-4 text-sm text-mist">
              — ${esc(d.nome)}
            </footer>
          </blockquote>
`,
    )
    .join("");
}

// Generate horarios HTML
function genHorarios() {
  return cfg.horarios
    .map((h, i) => {
      if (h.fechado) {
        return `<li data-config="horario-${i}">${esc(h.dias)}: fechado</li>`;
      }
      return `<li data-config="horario-${i}">${esc(h.dias)}: ${esc(h.faixa)}</li>`;
    })
    .join("\n              ");
}

// Build complete HTML
const html = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <script>
      document.documentElement.classList.add("js");
    </script>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${esc(cfg.nome)} | Corte e Barba no Bairro Europa, BH</title>
    <meta
      name="description"
      content="${esc(cfg.tagline)}. Avaliação ${cfg.avaliacao.nota.toFixed(1).replace(".", ",")} no Google. Agendamento pelo WhatsApp."
    />
    <meta name="theme-color" content="#0B0B0C" />
    <link rel="canonical" href="https://barbeariasnormandes.vercel.app/" />
    <meta
      name="google-site-verification"
      content="tnKOzDnokILjwrhQNsVA9c4x80_zXDyXJA84BjI2lDU"
    />

    <!-- Open Graph / Twitter -->
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="pt_BR" />
    <meta
      property="og:title"
      content="${esc(cfg.nome)} | Corte e Barba no Bairro Europa — BH"
    />
    <meta
      property="og:description"
      content="Corte masculino, barba com toalha quente e combo, por ordem de chegada e horário marcado. Bairro Europa, Belo Horizonte. Agendamento pelo WhatsApp."
    />
    <meta property="og:url" content="https://barbeariasnormandes.vercel.app/" />
    <meta
      property="og:image"
      content="https://barbeariasnormandes.vercel.app/assets/img/og.jpg"
    />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta
      name="twitter:title"
      content="${esc(cfg.nome)} | Corte e Barba — Bairro Europa, BH"
    />
    <meta
      name="twitter:description"
      content="Corte masculino, barba com toalha quente e combo, por ordem de chegada e horário marcado. Agendamento pelo WhatsApp."
    />

    <link rel="icon" href="assets/favicon.ico" sizes="48x48" />
    <link
      rel="icon"
      href="assets/favicon-64.png"
      sizes="64x64"
      type="image/png"
    />
    <link rel="apple-touch-icon" href="assets/favicon-64.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Inter:wght@400;500;600&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="assets/css/styles.css" />

    <!-- JSON-LD: dados estruturados (regenerados pelo main.js a partir do site.config.js) -->
    <script type="application/ld+json" id="ld-local">
      {
        "@context": "https://schema.org",
        "@type": "HairSalon",
        "name": "${esc(cfg.nome)}",
        "description": "${esc(cfg.tagline)}",
        "telephone": "+${cfg.whatsapp.numero}",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "${esc(cfg.endereco.logradouro)}",
          "addressLocality": "${esc(cfg.endereco.cidade)}",
          "addressRegion": "${esc(cfg.endereco.uf)}",
          "postalCode": "${esc(cfg.endereco.cep)}",
          "addressCountry": "BR"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": -19.93,
          "longitude": -43.94
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "${cfg.avaliacao.nota.toFixed(1)}",
          "reviewCount": "${cfg.avaliacao.total}"
        },
        "priceRange": "R$ —",
        "openingHoursSpecification": [
${cfg.horarios
  .filter((h) => h.dayOfWeek && h.opens && h.closes)
  .map(
    (h) => `          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ${JSON.stringify(h.dayOfWeek)},
            "opens": "${h.opens}",
            "closes": "${h.closes}"
          }`,
  )
  .join(",\n")}
        ]
      }
    </script>
    <script type="application/ld+json" id="ld-faq">
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "É necessário agendar previamente?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "O atendimento é realizado por ordem de chegada e horário marcado e, conforme a disponibilidade do dia, também aceitamos encaixes. Recomendamos a reserva pelo WhatsApp."
            }
          },
          {
            "@type": "Question",
            "name": "Quais formas de pagamento são aceitas?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Crédito, débito e pagamento por aproximação (NFC)."
            }
          },
          {
            "@type": "Question",
            "name": "Atendem crianças?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sim. Atendemos crianças também."
            }
          },
          {
            "@type": "Question",
            "name": "Quais são os horários de funcionamento?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Terça a sexta, das 9h às 19h, e sábado, das 9h às 18h. Domingo e segunda, fechado. Recomendamos confirmar pelo WhatsApp, pois a agenda pode variar."
            }
          },
          {
            "@type": "Question",
            "name": "Como chegar até o estabelecimento?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Estamos na Rua Haia, 15, no bairro Europa, em Belo Horizonte. Utilize o botão Abrir rota para traçar o percurso pelo mapa."
            }
          }
        ]
      }
    </script>
  </head>

  <body class="bg-ink text-bone">
    <a
      href="#conteudo"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-gold focus:px-4 focus:py-2 focus:font-semibold focus:text-ink"
      >Pular para o conteúdo</a
    >

    <!-- § header -->
    <header
      class="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-ink/90 backdrop-blur"
    >
      <nav
        class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8"
        aria-label="Principal"
      >
        <a
          href="#hero"
          class="flex items-center"
          aria-label="${esc(cfg.nome)} — início"
        >
          <img
            src="assets/img/logo-circular-transparent.png"
            alt="${esc(cfg.nome)}"
            class="h-9 w-9 md:h-10 md:w-10"
            width="192"
            height="192"
            fetchpriority="high"
          />
        </a>
        <ul class="hidden items-center gap-8 text-sm text-mist md:flex">
          <li>
            <a href="#servicos" class="transition-colors hover:text-gold"
              >Serviços</a
            >
          </li>
          <li>
            <a href="#cosmeticos" class="transition-colors hover:text-gold"
              >Cosméticos</a
            >
          </li>
          <li>
            <a href="#bastidores" class="transition-colors hover:text-gold"
              >Ambiente</a
            >
          </li>
          <li>
            <a href="#avaliacoes" class="transition-colors hover:text-gold"
              >Avaliações</a
            >
          </li>
          <li>
            <a href="#local" class="transition-colors hover:text-gold"
              >Localização</a
            >
          </li>
        </ul>
        <a
          href="#agendar"
          class="hidden border border-gold px-4 py-2 font-display text-xs font-bold tracking-[0.15em] text-gold uppercase transition-colors hover:bg-gold hover:text-ink md:inline-block"
          >Agendar</a
        >
      </nav>
    </header>

    <main id="conteudo" tabindex="-1">
      <!-- § hero -->
      <section
        id="hero"
        class="relative flex min-h-svh items-center overflow-hidden pt-20"
      >
        <img
          src="assets/img/1.webp"
          alt="Interior da ${esc(cfg.nome)} com cadeiras de barbeiro, sofá e galeria de fotos na parede"
          class="absolute inset-0 h-full w-full object-cover object-center opacity-45"
          fetchpriority="high"
          width="329"
          height="510"
        />
        <div
          class="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40"
          aria-hidden="true"
        ></div>

        <div
          class="relative mx-auto w-full max-w-6xl px-4 py-24 md:px-8 md:py-32"
        >
          <p class="eyebrow mb-6 text-center">
            ${esc(cfg.nome)}&nbsp;—&nbsp;Desde 2000&nbsp;—&nbsp;Bairro Europa, BH
          </p>
          <h1
            class="max-w-3xl mx-auto text-center text-5xl leading-[1.05] font-extrabold text-bone md:text-7xl"
          >
            A arte de cuidar<br />
            <span class="text-gold">da sua imagem.</span>
          </h1>
          <p
            class="mt-6 max-w-2xl mx-auto text-center text-lg text-mist md:text-xl leading-relaxed"
          >
            Atendimento por ordem de chegada e horário marcado no bairro
            Europa, Belo Horizonte. Corte, barba clássica, combo, sobrancelha e
            relaxamento executados com esmero e pontualidade.
          </p>
          <div
            class="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:items-center"
          >
            <a
              href="https://wa.me/${cfg.whatsapp.numero}"
              data-wa-cta="hero"
              class="btn-gold w-full sm:w-auto"
              data-testid="cta-hero"
              >Agendar no WhatsApp</a
            >
            <a
              href="#servicos"
              class="text-sm tracking-wide text-mist underline-offset-4 transition-colors hover:text-gold hover:underline"
              >Conhecer os serviços ↓</a
            >
          </div>
          <p
            class="mt-10 flex items-center justify-center gap-2 text-sm text-mist"
          >
            <span aria-hidden="true" class="text-gold">★</span>
            <strong class="text-bone" data-config="avaliacao-nota">${cfg.avaliacao.nota.toFixed(1).replace(".", ",")}</strong>
            <span data-config="avaliacao-total">(${cfg.avaliacao.total} avaliações)</span> no Google
          </p>
        </div>
      </section>

      <!-- § pilares -->
      <section
        class="border-y border-white/5 bg-surface"
        aria-labelledby="pilares-titulo"
      >
        <div class="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-20">
          <h2 id="pilares-titulo" class="sr-only">Nossos pilares</h2>
          <div class="grid items-start gap-12 md:grid-cols-2 md:gap-16">
            <figure class="reveal relative overflow-hidden">
              <img
                src="assets/img/web/ferramentas.jpg"
                alt="Máquinas de corte, tesoura, pente e pomadas sobre uma placa de ardósia"
                class="aspect-4/3 w-full object-cover grayscale-[15%]"
                loading="lazy"
                width="1400"
                height="933"
              />
            </figure>
            <div class="grid gap-10">
              <article class="reveal">
                <svg
                  class="mb-4 h-8 w-8 text-gold"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z"
                  />
                </svg>
                <h3 class="mb-2 text-xl text-bone">Técnica</h3>
                <p class="text-mist">
                  Cada corte estudado em função de suas feições e do seu estilo
                  — do clássico ao contemporâneo.
                </p>
              </article>
              <article class="reveal">
                <svg
                  class="mb-4 h-8 w-8 text-gold"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 3.75v7.5m0 0v7.5m0-7.5h7.5m-7.5 0H4.5"
                  />
                </svg>
                <h3 class="mb-2 text-xl text-bone">Higiene</h3>
                <p class="text-mist">
                  Instrumentos rigorosamente higienizados a cada atendimento e
                  toalha exclusiva para cada cliente.
                </p>
              </article>
              <article class="reveal">
                <svg
                  class="mb-4 h-8 w-8 text-gold"
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                <h3 class="mb-2 text-xl text-bone">Pontualidade</h3>
                <p class="text-mist">
                  Respeitamos o horário marcado e a ordem de chegada, com
                  atendimento organizado para que nenhum cliente precise
                  esperar.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <!-- § experiencia -->
      <section
        id="experiencia"
        class="relative overflow-hidden"
        aria-labelledby="experiencia-titulo"
      >
        <img
          src="assets/img/web/barba-tesoura.jpg"
          alt=""
          class="absolute inset-0 h-full w-full object-cover object-center opacity-40"
          loading="lazy"
          width="1600"
          height="1067"
        />
        <div
          class="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/50"
          aria-hidden="true"
        ></div>
        <div class="relative mx-auto max-w-6xl px-4 py-20 md:px-8 md:py-28">
          <div class="reveal max-w-xl">
            <p class="eyebrow mb-4">A experiência</p>
            <h2
              id="experiencia-titulo"
              class="text-4xl leading-[1.1] text-bone md:text-5xl"
            >
              Mais que um corte —<br />
              <span class="text-gold">um momento de tranquilidade.</span>
            </h2>
            <p class="mt-5 text-lg text-mist">
              por ordem de chegada e horário marcado, toalha quente e sem
              esperas. Acomode-se na cadeira, deixe o mundo lá fora à porta — e
              retome o dia com o visual renovado e a mente tranquila.
            </p>
          </div>
        </div>
      </section>

      <!-- § servicos -->
      <section
        id="servicos"
        class="mx-auto max-w-6xl px-4 py-20 md:px-8 md:py-28"
        aria-labelledby="servicos-titulo"
      >
        <p class="eyebrow mb-4">Cardápio</p>
        <h2 id="servicos-titulo" class="text-4xl text-bone md:text-5xl">
          Serviços
        </h2>
        <p class="mt-4 max-w-xl text-mist">
          Selecione o serviço de seu interesse — a duração está indicada
          abaixo. O valor é informado no atendimento via WhatsApp.
        </p>

        <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
${genServices()}
        </div>
      </section>

      <!-- § cosmeticos -->
      <section
        id="cosmeticos"
        class="mx-auto max-w-6xl px-4 py-20 md:px-8 md:py-28"
        aria-labelledby="cosmeticos-titulo"
      >
        <p class="eyebrow mb-4">Cosméticos</p>
        <h2 id="cosmeticos-titulo" class="text-4xl text-bone md:text-5xl">
          Para manter o resultado em casa
        </h2>
        <p class="mt-4 max-w-xl text-mist">
          Linha de cosméticos selecionada pela ${esc(cfg.nome)},
          disponível para aquisição durante o seu atendimento. Valores
          sob consulta.
        </p>

        <div
          class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          id="cosmeticos-grid"
        >
${genCosmeticos()}
        </div>
      </section>

      <!-- § bastidores -->
      <section
        id="bastidores"
        class="border-y border-white/5 bg-surface"
        aria-labelledby="bastidores-titulo"
      >
        <div class="mx-auto max-w-6xl px-4 py-20 md:px-8 md:py-28">
          <p class="eyebrow mb-4">Bastidores</p>
          <h2 id="bastidores-titulo" class="text-4xl text-bone md:text-5xl">
            Por dentro da ${esc(cfg.nome).replace("S. Normandes", "S.\\u00A0Normandes")}
          </h2>
          <p class="mt-4 max-w-xl text-mist">
            Ambiente preparado para o seu horário.
          </p>

          <div
            class="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"
          >
            <figure class="reveal relative overflow-hidden aspect-4/5">
              <img
                src="assets/img/normandes.webp"
                alt="Normandes cortando o cabelo de um cliente na cadeira da barbearia"
                class="h-full w-full object-cover object-center grayscale-[15%] transition-transform duration-500 hover:scale-105"
                loading="lazy"
                width="400"
                height="500"
              />
            </figure>
            <figure class="reveal relative overflow-hidden aspect-4/5">
              <img
                src="assets/img/BARBEARIA 1.avif"
                alt="Ambiente interno da ${esc(cfg.nome)}"
                class="h-full w-full object-cover object-center grayscale-[15%] transition-transform duration-500 hover:scale-105"
                loading="lazy"
                width="400"
                height="500"
              />
            </figure>
            <figure class="reveal relative overflow-hidden aspect-4/5">
              <img
                src="assets/img/BARBEARIA 2.avif"
                alt="Detalhes e acabamento na ${esc(cfg.nome)}"
                class="h-full w-full object-cover object-center grayscale-[15%] transition-transform duration-500 hover:scale-105"
                loading="lazy"
                width="400"
                height="500"
              />
            </figure>
            <figure class="reveal relative overflow-hidden aspect-4/5">
              <img
                src="assets/img/BARBEARIA 3.avif"
                alt="Cadeira de atendimento e bancada"
                class="h-full w-full object-cover object-center grayscale-[15%] transition-transform duration-500 hover:scale-105"
                loading="lazy"
                width="400"
                height="500"
              />
            </figure>
            <figure class="reveal relative overflow-hidden aspect-4/5">
              <img
                src="assets/img/BARBEARIA 4.avif"
                alt="Atendimento profissional na ${esc(cfg.nome)}"
                class="h-full w-full object-cover object-center grayscale-[15%] transition-transform duration-500 hover:scale-105"
                loading="lazy"
                width="400"
                height="500"
              />
            </figure>
            <figure class="reveal relative overflow-hidden aspect-4/5">
              <img
                src="assets/img/BARBEARIA 5.avif"
                alt="Decoração e estilo da barbearia"
                class="h-full w-full object-cover object-center grayscale-[15%] transition-transform duration-500 hover:scale-105"
                loading="lazy"
                width="400"
                height="500"
              />
            </figure>
            <figure class="reveal relative overflow-hidden aspect-4/5">
              <img
                src="assets/img/BARBEARIA 6.avif"
                alt="Espaço aconchegante da ${esc(cfg.nome)}"
                class="h-full w-full object-cover object-center grayscale-[15%] transition-transform duration-500 hover:scale-105"
                loading="lazy"
                width="400"
                height="500"
              />
            </figure>
          </div>
        </div>
      </section>

      <!-- § avaliacoes -->
      <section
        id="avaliacoes"
        class="mx-auto max-w-6xl px-4 py-20 md:px-8 md:py-28"
        aria-labelledby="avaliacoes-titulo"
      >
        <p class="eyebrow mb-4">Reconhecimento</p>
        <div class="flex flex-wrap items-end justify-between gap-4">
          <h2 id="avaliacoes-titulo" class="text-4xl text-bone md:text-5xl">
            A confiança de quem já nos visitou
          </h2>
          <p class="flex items-center gap-2 text-mist">
            <span aria-hidden="true" class="text-gold">★</span>
            <strong class="text-bone" data-config="avaliacao-nota">${cfg.avaliacao.nota.toFixed(1).replace(".", ",")}</strong>
            <span data-config="avaliacao-total">(${cfg.avaliacao.total} avaliações)</span> no Google
          </p>
        </div>

        <div class="mt-12 grid gap-6 md:grid-cols-3" id="depoimentos-grid">
${genDepoimentos()}
        </div>

        <a
          data-config="avaliacao-url"
          href="${esc(cfg.avaliacao.url)}"
          class="mt-8 inline-block text-sm text-gold underline-offset-4 hover:underline"
          target="_blank"
          rel="noopener noreferrer"
          >Ver no Google Maps →</a
        >
      </section>

      <!-- § local -->
      <section
        id="local"
        class="border-y border-white/5 bg-surface"
        aria-labelledby="local-titulo"
      >
        <div
          class="mx-auto grid max-w-6xl gap-12 px-4 py-20 md:grid-cols-2 md:px-8 md:py-28"
        >
          <div class="reveal">
            <p class="eyebrow mb-4">Onde estamos</p>
            <h2 id="local-titulo" class="text-4xl text-bone md:text-5xl">
              Bairro Europa, BH
            </h2>

            <h3 class="mb-1 mt-8 text-xs tracking-widest text-mist uppercase">
              Endereço
            </h3>
            <address class="not-italic">
              <p class="text-bone" data-config="endereco">${esc(cfg.endereco.completo)}</p>
            </address>

            <div class="mt-6">
              <h3 class="mb-1 text-xs tracking-widest text-mist uppercase">
                Horário
              </h3>
              <ul class="text-bone">
${genHorarios()}
              </ul>
              <p class="mt-2 text-sm text-mist">
                Recomendamos confirmar pelo WhatsApp antes de sua visita, pois a
                agenda pode variar.
              </p>
            </div>

            <div class="mt-6">
              <h3 class="mb-1 text-xs tracking-widest text-mist uppercase">
                Pagamento
              </h3>
              <p class="text-bone" data-config="pagamentos">${esc(cfg.pagamentos.join(" · "))}</p>
            </div>

            <div class="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                data-config="rota-url"
                href="${esc(cfg.mapa.rota)}"
                class="btn-gold"
                target="_blank"
                rel="noopener noreferrer"
                >Abrir rota</a
              >
              <a
                data-wa-cta="local"
                href="#agendar"
                class="inline-flex items-center justify-center border border-white/20 px-8 py-4 font-display text-sm font-bold tracking-[0.1em] text-bone uppercase transition-colors hover:border-gold hover:text-gold"
                >Chamar no WhatsApp</a
              >
            </div>
          </div>

          <div class="reveal min-h-80 overflow-hidden border border-white/10">
            <iframe
              data-config="mapa-embed"
              src="${esc(cfg.mapa.embed)}"
              title="Mapa da ${esc(cfg.nome)} — ${esc(cfg.endereco.completo)}"
              class="h-full min-h-80 w-full border-0 grayscale-[60%]"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            ></iframe>
          </div>
        </div>
      </section>

      <!-- § faq -->
      <section
        id="faq"
        class="mx-auto max-w-3xl px-4 py-20 md:px-8 md:py-28"
        aria-labelledby="faq-titulo"
      >
        <p class="eyebrow mb-4">Esclarecimentos</p>
        <h2 id="faq-titulo" class="text-4xl text-bone md:text-5xl">
          Perguntas frequentes
        </h2>

        <div class="mt-10 divide-y divide-white/10 border-y border-white/10">
          <details class="group py-5">
            <summary
              class="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-semibold text-bone"
            >
              É necessário agendar previamente?
              <span
                class="text-gold transition-transform group-open:rotate-45"
                aria-hidden="true"
                >＋</span
              >
            </summary>
            <p class="mt-3 text-mist">
              O atendimento é realizado por ordem de chegada e horário marcado
              e, conforme a disponibilidade do dia, também aceitamos encaixes.
              Recomendamos a reserva pelo WhatsApp.
            </p>
          </details>
          <details class="group py-5">
            <summary
              class="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-semibold text-bone"
            >
              Quais formas de pagamento são aceitas?
              <span
                class="text-gold transition-transform group-open:rotate-45"
                aria-hidden="true"
                >＋</span
              >
            </summary>
            <p class="mt-3 text-mist">
              Crédito, débito e pagamento por aproximação (NFC).
            </p>
          </details>
          <details class="group py-5">
            <summary
              class="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-semibold text-bone"
            >
              Atendem crianças?
              <span
                class="text-gold transition-transform group-open:rotate-45"
                aria-hidden="true"
                >＋</span
              >
            </summary>
            <p class="mt-3 text-mist">Sim. Atendemos crianças também.</p>
          </details>
          <details class="group py-5">
            <summary
              class="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-semibold text-bone"
            >
              Quais são os horários de funcionamento?
              <span
                class="text-gold transition-transform group-open:rotate-45"
                aria-hidden="true"
                >＋</span
              >
            </summary>
            <p class="mt-3 text-mist">
              Terça a sexta, das 9h às 19h, e sábado, das 9h às 18h. Domingo e
              segunda, fechado. Recomendamos confirmar pelo WhatsApp, pois a
              agenda pode variar.
            </p>
          </details>
          <details class="group py-5">
            <summary
              class="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-semibold text-bone"
            >
              Como chegar até o estabelecimento?
              <span
                class="text-gold transition-transform group-open:rotate-45"
                aria-hidden="true"
                >＋</span
              >
            </summary>
            <p class="mt-3 text-mist">
              Estamos na Rua Haia, 15, no bairro Europa, em Belo Horizonte.
              Utilize o botão “Abrir rota” para traçar o percurso pelo mapa.
            </p>
          </details>
        </div>
      </section>

      <!-- § agendar -->
      <section
        id="agendar"
        class="relative overflow-hidden border-t border-gold/30"
        aria-labelledby="agendar-titulo"
      >
        <img
          src="assets/img/web/tijolo-cadeiras.jpg"
          alt=""
          class="absolute inset-0 h-full w-full object-cover object-center opacity-25"
          loading="lazy"
          width="1800"
          height="1196"
        />
        <div class="absolute inset-0 bg-ink/85" aria-hidden="true"></div>
        <div
          class="relative mx-auto max-w-3xl px-4 py-20 text-center md:px-8 md:py-28"
        >
          <p class="eyebrow mb-4">Agendamento direto</p>
          <h2 id="agendar-titulo" class="text-4xl text-bone md:text-5xl">
            Reserve o seu horário pelo WhatsApp
          </h2>
          <p class="mx-auto mt-4 max-w-xl text-mist">
            Mensagem previamente preenchida com o serviço e o barbeiro
            escolhidos — basta enviar.
          </p>

          <form
            class="mx-auto mt-10 grid max-w-lg gap-4 text-left"
            id="form-agendar"
            action="https://wa.me/${cfg.whatsapp.numero}"
            method="get"
          >
            <div>
              <label
                for="select-servico"
                class="mb-1 block text-xs tracking-widest text-mist uppercase"
                >Serviço</label
              >
              <select
                id="select-servico"
                class="w-full border border-white/20 bg-ink px-4 py-3 text-bone transition-colors focus:border-gold"
              >
${cfg.servicos.map((s) => `                <option value="${s.id}">${esc(s.nome)}</option>`).join("\n")}
              </select>
            </div>
            <div>
              <label
                for="select-barbeiro"
                class="mb-1 block text-xs tracking-widest text-mist uppercase"
                >Barbeiro</label
              >
              <select
                id="select-barbeiro"
                class="w-full border border-white/20 bg-ink px-4 py-3 text-bone transition-colors focus:border-gold"
              >
${cfg.barbeiros.map((b) => `                <option>${esc(b)}</option>`).join("\n")}
              </select>
            </div>
            <button
              type="submit"
              data-testid="cta-form"
              class="btn-gold mt-2 w-full"
            >
              Abrir WhatsApp
            </button>
            <p class="text-center text-sm text-mist">
              Resposta ágil · Horário sujeito a confirmação
            </p>
          </form>
        </div>
      </section>
    </main>

    <!-- § rodape -->
    <footer class="border-t border-white/10 bg-ink">
      <div
        class="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3 md:px-8"
      >
        <div>
          <div class="flex flex-col items-center gap-3">
            <img
              src="assets/img/logo-circular-transparent.png"
              alt="${esc(cfg.nome)}"
              class="h-16 w-16"
              width="192"
              height="192"
            />
            <p class="font-display text-sm font-extrabold tracking-[0.2em] text-bone uppercase">
              ${esc(cfg.nome)}
            </p>
          </div>
          <p class="mt-3 max-w-xs text-sm text-mist" data-config="tagline">${esc(cfg.tagline)}</p>
        </div>
        <div class="text-sm">
          <h2 class="mb-3 text-xs tracking-widest text-mist uppercase">
            Contato
          </h2>
          <p class="text-bone" data-config="endereco">${esc(cfg.endereco.completo)}</p>
          <p class="mt-2">
            <a
              data-config="whatsapp-exibicao"
              href="https://wa.me/${cfg.whatsapp.numero}"
              class="text-gold hover:underline"
              >${esc(cfg.whatsapp.exibicao)}</a
            >
          </p>
          <p class="mt-2">
            <a
              data-config="instagram-url"
              href="${esc(cfg.instagram.url)}"
              class="text-gold hover:underline"
              target="_blank"
              rel="noopener noreferrer"
              >${esc(cfg.instagram.handle)}</a
            >
          </p>
        </div>
        <div class="text-sm">
          <h2 class="mb-3 text-xs tracking-widest text-mist uppercase">
            Horário
          </h2>
          <ul class="text-mist">
${genHorarios()}
          </ul>
        </div>
      </div>
      <div class="border-t border-white/5 py-6 text-center text-xs text-mist">
        © <span id="ano">2026</span> ${esc(cfg.nome)}. Todos os direitos
        reservados.
      </div>
    </footer>

    <!-- § botao fixo mobile -->
    <a
      id="wa-fixo"
      href="https://wa.me/${cfg.whatsapp.numero}"
      data-wa-cta="fixo"
      class="btn-gold pb-safe fixed inset-x-4 bottom-4 z-50 translate-y-24 opacity-0 transition-all duration-300 md:hidden"
      data-testid="cta-fixo"
      aria-label="Agendar no WhatsApp"
    >
      <svg
        class="h-5 w-5"
        aria-hidden="true"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173
.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-
.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.4
87-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875
1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719
2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0
1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884
2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815
11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0
0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"
        />
      </svg>
      Agendar no WhatsApp
    </a>

    <script src="site.config.js"></script>
    <script src="assets/js/main.js"></script>
  </body>
</html>`;

// Write as UTF-8 without BOM
fs.writeFileSync("G:\\OpenCode\\NORMANDES\\index.html", html, "utf8");
console.log("index.html generated successfully!");
