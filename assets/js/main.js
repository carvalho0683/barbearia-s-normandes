/* ══════════════════════════════════════════════════════════════════════
   MAIN.JS — Barbearia Rota 66
   • Aplica site.config.js no DOM (spans data-config)
   • Monta links WhatsApp com mensagem pré-preenchida (serviço + barbeiro)
   • Regenera JSON-LD (HairSalon) a partir do config
     (FAQPage #ld-faq é estático — editar HTML e JSON-LD juntos, ver checklist)
   • Reveal on scroll (com respeito a prefers-reduced-motion)
   • Botão fixo mobile (aparece após o hero)
   Sem dependências externas.
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG;
  if (!cfg) return;

  /* ── Helpers ─────────────────────────────────────────────────────────── */

  function waLink(servico, barbeiro) {
    // Mensagem condicional: sem serviço/barbeiro definidos, não envia
    // "A definir" para o WhatsApp do negócio (ex.: CTA do hero).
    var partes = ["Olá. Vim pelo site da Barbearia S. Normandes."];
    if (servico) partes.push("Serviço: " + servico + ".");
    if (barbeiro) partes.push("Barbeiro: " + barbeiro + ".");
    partes.push("Gostaria de agendar um horário, por favor.");
    return (
      "https://wa.me/" +
      cfg.whatsapp.numero +
      "?text=" +
      encodeURIComponent(partes.join(" "))
    );
  }

  function servicoPorId(id) {
    for (var i = 0; i < cfg.servicos.length; i++) {
      if (cfg.servicos[i].id === id) return cfg.servicos[i];
    }
    return cfg.servicos[0] || null;
  }

  /* Defesa em profundidade: só aceita URLs https vindas do config */
  function urlHttps(u) {
    return typeof u === "string" && /^https:\/\//.test(u) ? u : "#";
  }

  /* ── Analytics GA4: só carrega se analytics.ga4Id estiver preenchido.
     Sem ID, nenhum script externo é chamado e nenhum cookie é criado. ── */
  var ga4Id =
    cfg.analytics && /^G-[A-Z0-9]+$/i.test(cfg.analytics.ga4Id || "")
      ? cfg.analytics.ga4Id
      : "";

  function track(evento, params) {
    if (!ga4Id || typeof window.gtag !== "function") return;
    window.gtag("event", evento, params || {});
  }

  if (ga4Id) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", ga4Id);
    var gaScript = document.createElement("script");
    gaScript.async = true;
    gaScript.src =
      "https://www.googletagmanager.com/gtag/js?id=" +
      encodeURIComponent(ga4Id);
    document.head.appendChild(gaScript);
  }

  function setText(sel, valor) {
    var el = document.querySelector(sel);
    if (el) el.textContent = valor;
  }

  /* ── 1. Aplica config no DOM ─────────────────────────────────────────── */

  // Textos simples
  var mapaTextos = {
    endereco: cfg.endereco.completo,
    tagline: cfg.tagline,
    "avaliacao-nota": String(cfg.avaliacao.nota).replace(".", ","),
    "avaliacao-total": "(" + cfg.avaliacao.total + " avaliações)",
    "whatsapp-exibicao": cfg.whatsapp.exibicao,
    "instagram-url": null, // tratado abaixo (href)
  };

  document.querySelectorAll("[data-config]").forEach(function (el) {
    var chave = el.getAttribute("data-config");

    if (chave === "instagram-url") {
      el.href = urlHttps(cfg.instagram.url);
      el.textContent = cfg.instagram.handle;
      return;
    }
    if (chave === "avaliacao-url") {
      el.href = urlHttps(cfg.avaliacao.url);
      return;
    }
    if (chave === "rota-url") {
      el.href = urlHttps(cfg.mapa.rota);
      return;
    }
    if (chave === "mapa-embed") {
      el.src = urlHttps(cfg.mapa.embed);
      return;
    }
    if (chave === "pagamentos") {
      if (cfg.pagamentos && cfg.pagamentos.length) {
        el.textContent = cfg.pagamentos.join(" · ");
      }
      return;
    }
    if (chave.indexOf("horario-") === 0) {
      var idx = parseInt(chave.split("-")[1], 10);
      var h = cfg.horarios[idx];
      if (h) {
        el.textContent = h.dias + ": " + (h.fechado ? "fechado" : h.faixa);
      }
      return;
    }
    if (chave.indexOf("servico-") === 0) {
      // formato: servico-<id>-<campo>
      var partes = chave.split("-");
      var svc = servicoPorId(partes[1]);
      var campo = partes[2];
      if (
        svc &&
        (campo === "preco" || campo === "duracao" || campo === "textoApoio")
      ) {
        el.textContent = svc[campo];
      }
      return;
    }
    if (chave.indexOf("cosmetico-") === 0) {
      // formato: cosmetico-<nome>-textoApoio
      // nome pode ter espaços, então pegamos tudo entre "cosmetico-" e "-textoApoio"
      var prefix = "cosmetico-";
      var suffix = "-textoApoio";
      if (chave.startsWith(prefix) && chave.endsWith(suffix)) {
        var nomeCosmetico = chave.slice(prefix.length, -suffix.length);
        var cosmetico = cfg.cosmeticos.find(function (c) {
          return c.nome === nomeCosmetico;
        });
        if (cosmetico && cosmetico.textoApoio) {
          el.textContent = cosmetico.textoApoio;
        }
      }
      return;
    }
    if (mapaTextos[chave] !== undefined && mapaTextos[chave] !== null) {
      el.textContent = mapaTextos[chave];
    }
  });

  // Depoimentos: renderizados a partir do config (o HTML traz fallback
  // estático para o caso de JS desativado)
  var gridDepoimentos = document.getElementById("depoimentos-grid");
  if (gridDepoimentos && cfg.depoimentos && cfg.depoimentos.length) {
    gridDepoimentos.textContent = "";
    cfg.depoimentos.forEach(function (d) {
      var bq = document.createElement("blockquote");
      bq.className = "reveal is-visible rule-gold bg-surface p-6";
      var p = document.createElement("p");
      p.className = "text-bone";
      p.textContent = "“" + d.texto + "”";
      var foot = document.createElement("footer");
      foot.className = "mt-4 text-sm text-mist";
      foot.textContent = "— " + d.nome;
      bq.appendChild(p);
      bq.appendChild(foot);
      gridDepoimentos.appendChild(bq);
    });
  }

  // Cosméticos: renderizados a partir do config (o HTML traz fallback
  // estático para o caso de JS desativado)
  var gridCosmeticos = document.getElementById("cosmeticos-grid");
  if (gridCosmeticos && cfg.cosmeticos && cfg.cosmeticos.length) {
    gridCosmeticos.textContent = "";
    cfg.cosmeticos.forEach(function (c) {
      var card = document.createElement("article");
      card.className = "reveal is-visible rule-gold bg-surface p-6";
      var nome = document.createElement("h3");
      nome.className = "text-lg text-bone";
      nome.textContent = c.nome;
      var texto = document.createElement("p");
      texto.className = "mt-2 text-sm text-mist leading-relaxed";
      texto.textContent = c.textoApoio || "Disponível na barbearia";
      card.appendChild(nome);
      card.appendChild(texto);
      gridCosmeticos.appendChild(card);
    });
  }

  // WhatsApp: todos os [data-wa-cta] e [data-wa-servico]
  document.querySelectorAll("[data-wa-cta]").forEach(function (el) {
    el.href = waLink(null, null);
    el.target = "_blank";
    el.rel = "noopener noreferrer";
    el.addEventListener("click", function () {
      track("whatsapp_click", {
        cta_location: el.getAttribute("data-wa-cta"),
      });
    });
  });

  document.querySelectorAll("[data-wa-servico]").forEach(function (el) {
    var svc = servicoPorId(el.getAttribute("data-wa-servico"));
    el.href = waLink(svc ? svc.nome : null, null);
    el.target = "_blank";
    el.rel = "noopener noreferrer";
    el.addEventListener("click", function () {
      track("whatsapp_click", {
        cta_location: "card_servico",
        servico: svc ? svc.nome : null,
      });
    });
  });

  // Rodapé: link do WhatsApp
  var waRodape = document.querySelector('[data-config="whatsapp-exibicao"]');
  if (waRodape) {
    waRodape.href = waLink(null, null);
    waRodape.target = "_blank";
    waRodape.rel = "noopener noreferrer";
  }

  // Analytics: cliques de rota, avaliação Google e Instagram
  var linkRota = document.querySelector('[data-config="rota-url"]');
  if (linkRota) {
    linkRota.addEventListener("click", function () {
      track("directions_click", {});
    });
  }
  var linkAvaliacao = document.querySelector('[data-config="avaliacao-url"]');
  if (linkAvaliacao) {
    linkAvaliacao.addEventListener("click", function () {
      track("google_profile_click", {});
    });
  }
  var linkInstagram = document.querySelector('[data-config="instagram-url"]');
  if (linkInstagram) {
    linkInstagram.addEventListener("click", function () {
      track("instagram_click", {});
    });
  }

  /* ── 2. Formulário de agendamento (serviço + barbeiro) ───────────────── */

  var form = document.getElementById("form-agendar");
  var selServico = document.getElementById("select-servico");
  var selBarbeiro = document.getElementById("select-barbeiro");

  // Preenche <select> de serviços a partir do config
  if (selServico) {
    selServico.innerHTML = "";
    cfg.servicos.forEach(function (s) {
      var opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = s.nome;
      if (s.id === "combo") opt.selected = true;
      selServico.appendChild(opt);
    });
  }

  // Preenche <select> de barbeiros a partir do config
  if (selBarbeiro) {
    selBarbeiro.innerHTML = "";
    cfg.barbeiros.forEach(function (b) {
      var opt = document.createElement("option");
      opt.textContent = b;
      selBarbeiro.appendChild(opt);
    });
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var svc = servicoPorId(selServico ? selServico.value : "combo");
      var barbeiro = selBarbeiro ? selBarbeiro.value : null;
      track("agendamento_submit", { servico: svc.nome, barbeiro: barbeiro });
      window.open(waLink(svc.nome, barbeiro), "_blank", "noopener,noreferrer");
    });
  }

  /* ── 3. JSON-LD regenerado do config ─────────────────────────────────── */

  function rebuildJsonLd() {
    // Horários derivados de cfg.horarios (fonte única) — entradas com
    // dayOfWeek/opens/closes viram OpeningHoursSpecification
    var specs = (cfg.horarios || [])
      .filter(function (h) {
        return h.dayOfWeek && h.opens && h.closes;
      })
      .map(function (h) {
        return {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.dayOfWeek,
          opens: h.opens,
          closes: h.closes,
        };
      });

    var ldLocal = {
      "@context": "https://schema.org",
      "@type": "HairSalon",
      name: cfg.nome,
      description: cfg.tagline,
      telephone: "+" + cfg.whatsapp.numero,
      address: {
        "@type": "PostalAddress",
        streetAddress: cfg.endereco.logradouro,
        addressLocality: cfg.endereco.cidade,
        addressRegion: cfg.endereco.uf,
        postalCode: cfg.endereco.cep,
        addressCountry: "BR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -19.93,
        longitude: -43.94,
      },
      priceRange: "R$ —",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: String(cfg.avaliacao.nota),
        reviewCount: String(cfg.avaliacao.total),
      },
      openingHoursSpecification: specs,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços",
        itemListElement: cfg.servicos.map(function (s) {
          return {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.nome },
            priceSpecification: {
              "@type": "PriceSpecification",
              description: s.preco + " · " + s.duracao,
            },
          };
        }),
      },
    };

    var elLocal = document.getElementById("ld-local");
    if (elLocal) elLocal.textContent = JSON.stringify(ldLocal, null, 2);
  }

  rebuildJsonLd();

  /* ── 4. Reveal on scroll (respeita prefers-reduced-motion) ───────────── */

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = document.querySelectorAll(".reveal");

  if (reduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" },
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ── 5. Botão fixo mobile (aparece após o hero) ──────────────────────── */

  var fixo = document.getElementById("wa-fixo");
  var hero = document.getElementById("hero");

  function fixoVisivel(sim) {
    if (sim) {
      fixo.classList.add("translate-y-24", "opacity-0");
      fixo.classList.remove("translate-y-0", "opacity-100");
      fixo.setAttribute("inert", ""); // fora do foco do teclado enquanto oculto
    } else {
      fixo.classList.remove("translate-y-24", "opacity-0");
      fixo.classList.add("translate-y-0", "opacity-100");
      fixo.removeAttribute("inert");
    }
  }

  if (fixo && hero && "IntersectionObserver" in window) {
    var heroIo = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          fixoVisivel(entry.isIntersecting);
        });
      },
      { threshold: 0.1 },
    );
    heroIo.observe(hero);
  } else if (fixo) {
    // Sem IntersectionObserver: mostra o botão (nunca deixa controle invisível)
    fixoVisivel(false);
  }

  /* ── 6. Ano do rodapé ────────────────────────────────────────────────── */

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());
})();
