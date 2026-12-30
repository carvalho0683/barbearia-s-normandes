/* ══════════════════════════════════════════════════════════════════════
   SITE.CONFIG.JS — Barbearia Rota 66
   Fonte de dados editáveis da página.

   ATUALIZAÇÃO AUTOMÁTICA (ao recarregar a página):
     nome, tagline, whatsapp, endereco, horarios (texto + JSON-LD),
     instagram, avaliacao (nota/total/URL), pagamentos, barbeiros,
     servicos (nome/preco/duracao), cosmeticos (nome/preco),
      depoimentos, mapa (embed/rota).

   EDIÇÃO MANUAL (fora do config — ver DEPLOY-CHECKLIST.md):
     • FAQ: texto em index.html (§ faq) E JSON-LD #ld-faq — editar os dois juntos
     • canonical / og:url quando houver domínio próprio

   ⚠️ PLACEHOLDER antes da entrega ao cliente (ver DEPLOY-CHECKLIST.md):
      textos reais das avaliacoes do Google (precos/duracoes ja sao reais)
   ══════════════════════════════════════════════════════════════════════ */
window.SITE_CONFIG = {
  nome: "Barbearia Rota 66",
  tagline:
    "Corte e barba por ordem de chegada e com horário marcado, no bairro Europa, em Belo Horizonte",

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
    url: "https://www.google.com/maps/search/?api=1&query=Barbearia+Rota+66+Rua+Haia+15+Belo+Horizonte",
  },

  pagamentos: ["Crédito", "Débito", "Pagamento por aproximação (NFC)"],

  barbeiros: ["Normandes", "Qualquer barbeiro"],

  /* Google Analytics 4 — preencher com o ID (G-XXXXXXXXXX) da propriedade
     criada NA CONTA GOOGLE DO CLIENTE. Vazio = desligado (nenhum script
     carrega e nenhum cookie é criado). Ver GOOGLE-INTEGRATIONS.md. */
  analytics: {
    ga4Id: "G-KH5DFDKXN5",
  },

  /* Serviços — valores reais (R$ 40 corte · R$ 40 barba · combo = soma dos dois,
     sem desconto · R$ 30 sobrancelha · R$ 60 relaxamento) */
  servicos: [
    {
      id: "corte",
      nome: "Corte",
      descricao:
        "Corte masculino ajustado ao seu perfil, com acabamento preciso na nuca e nas laterais.",
      duracao: "30 min",
      preco: "R$ 40,00",
    },
    {
      id: "barba",
      nome: "Barba com toalha quente",
      descricao:
        "Barba clássica preparada com toalha quente, navalha e cuidados especiais com a pele.",
      duracao: "30 min",
      preco: "R$ 40,00",
    },
    {
      id: "combo",
      nome: "Combo Corte + Barba",
      descricao:
        "Corte e barba realizados no mesmo horário — para que saia impecável em uma única visita.",
      duracao: "50 min",
      preco: "R$ 80,00",
    },
    {
      id: "sobrancelha",
      nome: "Sobrancelha",
      descricao:
        "Desenho e alinhamento das sobrancelhas executados com precisão, em harmonia com as suas feições.",
      duracao: "15 min",
      preco: "R$ 30,00",
    },
    {
      id: "relaxamento",
      nome: "Relaxamento",
      descricao:
        "Relaxamento para cabelo curto masculino, que confere movimento e disciplina aos fios.",
      duracao: "30 min",
      preco: "R$ 60,00",
    },
  ],

  /* Cosméticos vendidos na barbearia — seção própria (§ cosméticos) */
  cosmeticos: [
    { nome: "Pomada Luke", preco: "R$ 30,00" },
    { nome: "Pomada Fox", preco: "R$ 30,00" },
    { nome: "Gel Look", preco: "R$ 25,00" },
    { nome: "Gel Black White", preco: "R$ 25,00" },
    { nome: "Shake", preco: "R$ 50,00" },
    { nome: "Óleo para barba", preco: "R$ 50,00" },
  ],

  /* ⚠️ PLACEHOLDER: textos provisórios — substituir pelos reais do Google */
  depoimentos: [
    {
      texto: "Serviço executado com primor e atendimento cortês. Recomendo.",
      nome: "Cliente Rota 66",
      placeholder: true,
    },
    {
      texto:
        "A barba com toalha quente é um privilégio. Ambiente agradável e bem cuidado.",
      nome: "Cliente Rota 66",
      placeholder: true,
    },
    {
      texto:
        "Pontualidade e capricho do início ao fim. Tornei-me cliente fiel.",
      nome: "Cliente Rota 66",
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
