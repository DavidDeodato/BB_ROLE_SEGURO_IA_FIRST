export interface Event {
  id: string
  name: string
  date: string
  location: string
  price: number
  image: string
  description: string
  riskLevel: "low" | "medium" | "high"
  category: string
}

export const events: Event[] = [
  {
    id: "1",
    name: "Festival de Música Eletrônica - Tomorrowland Brasil",
    date: "15 de Dezembro, 2024",
    location: "Parque Maeda, Itu - SP",
    price: 450.0,
    image: "/electronic-music-festival-crowd-lights.jpg",
    description:
      "O maior festival de música eletrônica do mundo chega ao Brasil! Três dias de música, arte e magia com os melhores DJs do mundo.",
    riskLevel: "high",
    category: "Festival",
  },
  {
    id: "2",
    name: "Stand-up Comedy - Rafinha Bastos",
    date: "20 de Dezembro, 2024",
    location: "Teatro Bradesco, São Paulo - SP",
    price: 120.0,
    image: "/comedy-theater-stage-spotlight.jpg",
    description: "Uma noite de risadas com um dos comediantes mais polêmicos e engraçados do Brasil.",
    riskLevel: "low",
    category: "Comédia",
  },
  {
    id: "3",
    name: "Rock in Rio 2024",
    date: "22 de Dezembro, 2024",
    location: "Cidade do Rock, Rio de Janeiro - RJ",
    price: 650.0,
    image: "/rock-concert-stage-massive-crowd.jpg",
    description: "O maior festival de rock e pop do mundo! Grandes nomes da música mundial em um único lugar.",
    riskLevel: "high",
    category: "Festival",
  },
  {
    id: "4",
    name: "Lollapalooza Brasil 2024",
    date: "28 de Dezembro, 2024",
    location: "Autódromo de Interlagos, São Paulo - SP",
    price: 890.0,
    image: "/indie-music-festival-colorful-stage.jpg",
    description: "Festival alternativo com o melhor do indie, rock, eletrônico e hip-hop.",
    riskLevel: "high",
    category: "Festival",
  },
  {
    id: "5",
    name: "Peça Teatral - Hamilton",
    date: "10 de Janeiro, 2025",
    location: "Teatro Renault, São Paulo - SP",
    price: 280.0,
    image: "/broadway-musical-theater-performance.jpg",
    description: "O musical da Broadway que revolucionou o teatro chega ao Brasil!",
    riskLevel: "low",
    category: "Teatro",
  },
  {
    id: "6",
    name: "Festa Ano Novo - Copacabana",
    date: "31 de Dezembro, 2024",
    location: "Praia de Copacabana, Rio de Janeiro - RJ",
    price: 0,
    image: "/new-years-eve-fireworks-beach-celebration.jpg",
    description: "A maior festa de réveillon do mundo! Música, queima de fogos e muita energia positiva.",
    riskLevel: "medium",
    category: "Festa",
  },
]

export const getInsurancePrice = (riskLevel: string): number => {
  switch (riskLevel) {
    case "high":
      return 6.0
    case "medium":
      return 4.9
    case "low":
      return 3.2
    default:
      return 4.9
  }
}

export const faqData = [
  {
    question: "O que é o BB Rolê Seguro?",
    answer:
      "É um microseguro por evento que protege seu celular contra roubo e transações fraudulentas durante shows, festas e eventos.",
  },
  {
    question: "Como ativo a cobertura?",
    answer:
      'É super simples! Ao comprar seu ingresso, marque a opção "Ativar BB Rolê Seguro". A cobertura será ativada automaticamente quando você fizer check-in no evento.',
  },
  {
    question: "Quanto custa?",
    answer: "O preço varia de acordo com o risco do evento, mas geralmente fica entre R$ 3,20 e R$ 6,00 por evento.",
  },
  {
    question: "O que está coberto?",
    answer:
      "Roubo do celular durante o evento, transações bancárias sob coação, assistência digital para bloqueio de apps e contas, e suporte psicológico pós-incidente.",
  },
  {
    question: "Quanto tempo dura a cobertura?",
    answer: "A cobertura começa no check-in e dura até 60 minutos após o término oficial do evento.",
  },
  {
    question: "Como abro um sinistro?",
    answer:
      "Pelo app ou site, você relata o ocorrido, envia as evidências (print do bloqueio, BO digital, etc) e nossa equipe analisa em até 48h.",
  },
  {
    question: "Preciso fazer Boletim de Ocorrência?",
    answer: "Sim, o BO digital é uma das evidências necessárias para a análise do sinistro.",
  },
  {
    question: "O seguro cobre perda do celular?",
    answer: "Não. Cobrimos apenas roubo ou furto qualificado. Perda acidental não está coberta.",
  },
  {
    question: "E se eu esquecer de fazer check-in?",
    answer:
      "Infelizmente, a cobertura só é ativada com o check-in. Por isso, não esqueça de validar seu ingresso na entrada!",
  },
  {
    question: "Posso usar em qualquer evento?",
    answer:
      "O Rolê Seguro está disponível apenas em eventos parceiros que oferecem a opção no momento da compra do ingresso.",
  },
]
