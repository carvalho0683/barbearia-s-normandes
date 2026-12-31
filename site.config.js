/* ══════════════════════════════════════════════════════════════════════
   SITE.CONFIG.JS — Barbearia S. Normandes
   Fonte de dados editáveis da página.

   ATUALIZAÇÃO AUTOMÁTICA (ao recarregar a página):
     nome, tagline, whatsapp, endereco, horarios (texto + JSON-LD),
     instagram, avaliacao (nota/total/URL), pagamentos, barbeiros,
     servicos (nome/duracao/textoApoio), cosmeticos (nome/textoApoio),
      depoimentos, mapa (embed/rota).

   EDIÇÃO MANUAL (fora do config — ver DEPLOY-CHECKLIST.md):
     • FAQ: texto em index.html (§ faq) E JSON-LD #ld-faq — editar os dois juntos
     • canonical / og:url quando houver domínio próprio

   ⚠️ PLACEHOLDER antes da entrega ao cliente (ver DEPLOY-CHECKLIST.md):
      textos reais das avaliacoes do Google (precos/duracoes ja sao reais)
   ══════════════════════════════════════════════════════════════════════ */
window.SITE_CONFIG = {
  nome: "Barbearia S. Normandes",
  tagline:
    "Corte e barba por ordem de chegada e com horário marcado, no bairro Europa, em Belo Horizonte — desde 2000",

  /* WhatsApp — número em formato internacional, sem "+" nem espaços */
  whatsapp: {
    numero: "5531986707298",
    exibicao: "(31) 98670-7298",
  },

  endereco: {
    logradouro: "Rua Haia, 15",
    bairro: "Europa",
    cidade: "Belo Horizonte",
    uf: "MG",
    cep: "31620-560",
    completo: "Rua Haia, 15 — Europa, Belo Horizonte - MG, 31620-560",
  },

  /* ter–sex 9h–19h · sáb 9h–18h · dom/seg fechado
     dayOfWeek/opens/closes alimentam o JSON-LD (vazio = dia fechado) */
  horarios: [
    {
      dias: "Terça a sexta",
      faixa: "09h às 19h",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
    {
      dias: "Sábado",
      faixa: "09h às 18h",
      dayOfWeek: ["Saturday"],
      opens: "09:00",
      closes: "18:00",
    },
    { dias: "Domingo e segunda", fechado: true },
  ],

  instagram: {
    handle: "@barbearia_rota_66",
    url: "https://www.instagram.com/barbearia_rota_66/",
  },

  /* Avaliação real do Google — ⚠️ atualizar se mudar */
  avaliacao: {
    nota: 4.9,
    total: 43,
    url: "https://www.google.com/maps/search/?api=1&query=Barbearia+S.+Normandes+Rua+Haia+15+Belo+Horizonte",
  },

  pagamentos: ["Crédito", "Débito", "Pagamento por aproximação (NFC)"],

  barbeiros: ["Normandes", "Qualquer barbeiro"],

  /* Google Analytics 4 — preencher com o ID (G-XXXXXXXXXX) da propriedade
     criada NA CONTA GOOGLE DO CLIENTE. Vazio = desligado (nenhum script
     carrega e nenhum cookie é criado). Ver GOOGLE-INTEGRATIONS.md. */
  analytics: {
    ga4Id: "G-RG2Z9RWM6P",
  },

  /* Serviços — duração real + texto de apoio valorizando o serviço */
  servicos: [
    {
      id: "corte",
      nome: "Corte",
      duracao: "30 min",
      textoApoio:
        "Corte personalizado ao seu estilo e formato de rosto, com acabamento preciso nas laterais e nuca. Inclui lavagem e finalização.",
    },
    {
      id: "barba",
      nome: "Barba com toalha quente",
      duracao: "30 min",
      textoApoio:
        "Barba clássica com toalha quente, navalha e hidratação facial. Preparo da pele, aparo e contorno definido com produtos premium.",
    },
    {
      id: "combo",
      nome: "Combo Corte + Barba",
      duracao: "50 min",
      textoApoio:
        "Experiência completa: corte e barba no mesmo atendimento. Otimiza seu tempo com qualidade máxima em cada etapa.",
    },
    {
      id: "sobrancelha",
      nome: "Sobrancelha",
      duracao: "15 min",
      textoApoio:
        "Design e alinhamento das sobrancelhas com pinça e cera, respeitando a harmonia natural do seu rosto.",
    },
    {
      id: "relaxamento",
      nome: "Relaxamento",
      duracao: "30 min",
      textoApoio:
        "Relaxamento capilar para cabelos curtos masculinos: disciplina os fios, reduz volume e garante movimento natural.",
    },
  ],

  /* Cosméticos vendidos na barbearia — seção própria (§ cosméticos) */
  cosmeticos: [
    {
      nome: "Pomada Luke",
      textoApoio:
        "Fixação forte com acabamento matte. Ideal para penteados estruturados e duradouros. À base d'água, fácil remoção.",
    },
    {
      nome: "Pomada Fox",
      textoApoio:
        "Fixação média com brilho natural. Versátil para looks clássicos ou modernos. Não resseca os fios.",
    },
    {
      nome: "Gel Look",
      textoApoio:
        "Gel de alta fixação e brilho intenso. Modela com definição e controle total. Secagem rápida, sem resíduos.",
    },
    {
      nome: "Gel Black White",
      textoApoio:
        'Gel fixador extra-forte com efeito "úmido". Para estilos definidos e brilhantes que duram o dia todo.',
    },
    {
      nome: "After Shave",
      textoApoio:
        "Loção pós-barba refrescante e cicatrizante. Acalma a irritação, fecha os poros e hidrata a pele sensível.",
    },
    {
      nome: "Óleo para barba",
      textoApoio:
        "Blend de óleos nobres que amacia, hidrata e perfuma a barba. Previne coceira e pontas duplas. Uso diário.",
    },
  ],

  /* ⚠️ PLACEHOLDER: textos provisórios — substituir pelos reais do Google */
  depoimentos: [
    {
      texto: "Serviço executado com primor e atendimento cortês. Recomendo.",
      nome: "Cliente Barbearia S. Normandes",
      placeholder: true,
    },
    {
      texto:
        "A barba com toalha quente é um privilégio. Ambiente agradável e bem cuidado.",
      nome: "Cliente Barbearia S. Normandes",
      placeholder: true,
    },
    {
      texto:
        "Pontualidade e capricho do início ao fim. Tornei-me cliente fiel.",
      nome: "Cliente Barbearia S. Normandes",
      placeholder: true,
    },
  ],

  /* Mapa: busca por endereço (sem API key) */
  mapa: {
    embed:
      "https://www.google.com/maps?q=Rua+Haia,+15+-+Europa,+Belo+Horizonte+-+MG,+31620-560&output=embed",
    rota: "https://www.google.com/maps/dir/?api=1&destination=Rua+Haia,+15,+Europa,+Belo+Horizonte,+MG,+31620-560",
  },
};
