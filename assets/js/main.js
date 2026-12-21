/* ══════════════════════════════════════════════════════════════════════
   MAIN.JS — Barbearia Rota 66
   • Aplica site.config.js no DOM (spans data-config)
   • Monta links WhatsApp com mensagem pré-preenchida (serviço + barbeiro)
   • Regenera JSON-LD (HairSalon + FAQPage) a partir do config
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
    var nomeServico = servico || "A definir";
    var nomeBarbeiro = barbeiro || "A definir";
    var texto =
      "Olá! Vim pela Barbearia Rota 66. " +
      "Serviço: " +
      nomeServico +
      ". " +
      "Barbeiro: " +
      nomeBarbeiro +
      ". " +
      "Gostaria de agendar um horário.";
    return (
      "https://wa.me/" +
      cfg.whatsapp.numero +
      "?text=" +
      encodeURIComponent(texto)
    );
  }

  function servicoPorId(id) {
    for (var i = 0; i < cfg.servicos.length; i++) {
      if (cfg.servicos[i].id === id) return cfg.servicos[i];
    }
    return cfg.servicos[0];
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
      el.href = cfg.instagram.url;
      el.textContent = cfg.instagram.handle;
      return;
    }
    if (chave === "avaliacao-url") {
      el.href = cfg.avaliacao.url;
      return;
    }
    if (chave === "rota-url") {
      el.href = cfg.mapa.rota;
      return;
    }
    if (chave === "mapa-embed") {
      el.src = cfg.mapa.embed;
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
      if (svc && (campo === "preco" || campo === "duracao")) {
        el.textContent = svc[campo];
      }
      return;
    }
    if (mapaTextos[chave] !== undefined && mapaTextos[chave] !== null) {
      el.textContent = mapaTextos[chave];
    }
  });

  // WhatsApp: todos os [data-wa-cta] e [data-wa-servico]
  document.querySelectorAll("[data-wa-cta]").forEach(function (el) {
    el.href = waLink(null, null);
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });

  document.querySelectorAll("[data-wa-servico]").forEach(function (el) {
    var svc = servicoPorId(el.getAttribute("data-wa-servico"));
    el.href = waLink(svc.nome, null);
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });

  // Rodapé: link do WhatsApp
  var waRodape = document.querySelector('[data-config="whatsapp-exibicao"]');
  if (waRodape) {
    waRodape.href = waLink(null, null);
    waRodape.target = "_blank";
    waRodape.rel = "noopener noreferrer";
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
      window.open(waLink(svc.nome, barbeiro), "_blank", "noopener,noreferrer");
    });
  }

  /* ── 3. JSON-LD regenerado do config ─────────────────────────────────── */

  function rebuildJsonLd() {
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
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: String(cfg.avaliacao.nota),
        reviewCount: String(cfg.avaliacao.total),
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "19:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "09:00",
          closes: "18:00",
        },
      ],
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
      { threshold: 0.15 },
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ── 5. Botão fixo mobile (aparece após o hero) ──────────────────────── */

  var fixo = document.getElementById("wa-fixo");
  var hero = document.getElementById("hero");

  if (fixo && hero && "IntersectionObserver" in window) {
    var heroIo = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            fixo.classList.add("translate-y-24", "opacity-0");
            fixo.classList.remove("translate-y-0", "opacity-100");
          } else {
            fixo.classList.remove("translate-y-24", "opacity-0");
            fixo.classList.add("translate-y-0", "opacity-100");
          }
        });
      },
      { threshold: 0.1 },
    );
    heroIo.observe(hero);
  }

  /* ── 6. Ano do rodapé ────────────────────────────────────────────────── */

  var ano = document.getElementById("ano");
  if (ano) ano.textContent = String(new Date().getFullYear());
})();
