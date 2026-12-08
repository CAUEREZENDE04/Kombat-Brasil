export type Modality = {
  id: string;
  n: string;
  name: string;
  tag: string;
  short: string;
  image: string;
  rules: {
    rounds: string;
    area: string;
    equipment: string;
    prohibited: string;
    decision: string;
    note: string;
  };
};

export const modalities: Modality[] = [
  {
    id: "kombat-taekwondo",
    n: "01",
    name: "Kombat Taekwondo",
    tag: "Trocação contínua",
    short:
      "Taekwondo de combate profissional, com trocação contínua e regras próprias da liga.",
    image: "/images/taekwondo.jpg",
    rules: {
      rounds: "3 rounds de 2 minutos",
      area: "Octógono de 8 m",
      equipment: "Dobok Kombat, protetor de tronco, canela e bucal",
      prohibited: "Quedas, projeções e finalizações",
      decision: "Golpes conectados, knockdown e domínio de área",
      note: "A trocação não é interrompida após cada ponto: a luta segue até o fim do round.",
    },
  },
  {
    id: "jiujitsu",
    n: "02",
    name: "Jiujitsu",
    tag: "Submissão profissional",
    short:
      "Submissão profissional, com decisões baseadas na busca ativa pela finalização.",
    image: "/images/jiujitsu.jpg",
    rules: {
      rounds: "1 round de 8 minutos",
      area: "Tatame oficial de 64 m²",
      equipment: "Kimono oficial da liga ou rash guard",
      prohibited: "Golpes traumáticos e chaves de pé em pé",
      decision: "Finalização encerra; pontos e vantagens decidem",
      note: "Empate na pontuação vai para a decisão dos árbitros laterais.",
    },
  },
  {
    id: "kun-khmer",
    n: "03",
    name: "Kun Khmer",
    tag: "Cotovelos e joelhos",
    short:
      "Trocação tradicional cambojana, com contundência de cotovelos e joelhos.",
    image: "/images/kun-khmer.jpg",
    rules: {
      rounds: "3 rounds de 3 minutos",
      area: "Ringue oficial de 6 m",
      equipment: "Luvas de 4 oz, protetor de canela e bucal",
      prohibited: "Quedas, projeções e golpes na nuca",
      decision: "Contundência, knockdown e controle do clinch",
      note: "O clinch é permitido, com limite de cinco segundos sem golpe.",
    },
  },
  {
    id: "k1",
    n: "04",
    name: "K1",
    tag: "Alto impacto",
    short:
      "Kickboxing de alto impacto, com chutes contundentes e explosão em cada round.",
    image: "/images/k1.jpg",
    rules: {
      rounds: "3 rounds de 3 minutos",
      area: "Ringue oficial de 7 m",
      equipment: "Luvas de 10 oz, caneleira e protetor bucal",
      prohibited: "Cotoveladas, joelhadas e clinch prolongado",
      decision: "Contagem de golpes, knockdown e agressividade",
      note: "Low kick liberado em todas as categorias, inclusive amador.",
    },
  },
];

export const contactEmail = "contato@kombatbrasil.com";

export type LeagueEvent = {
  name: string;
  city: string;
  uf: string;
  /** Ainda não divulgado pela liga. */
  venue?: string;
  date: string;
};

/** Eventos divulgados no portal oficial. Local ainda não informado pela liga. */
export const events: LeagueEvent[] = [
  {
    name: "Kombat Challenge Series Brasil 01",
    city: "São Paulo",
    uf: "SP",
    date: "2026-11-14",
  },
  {
    name: "Kombat Grand Prix Brasil",
    city: "Rio de Janeiro",
    uf: "RJ",
    date: "2026-12-12",
  },
  {
    name: "Copa Kombat Brasil de Seletivas",
    city: "Belo Horizonte",
    uf: "MG",
    date: "2027-02-20",
  },
];

/**
 * Ranking oficial profissional do Kombat Global — 25/10/2026, até o KOMBAT 024.
 * Somente atletas brasileiros (BRA); a colocação é por divisão.
 */
export type RankedFighter = {
  name: string;
  modality: string;
  division: string;
  rank: number;
  wins: number;
  losses: number;
  /** KO/TKO no Taekwondo, finalizações no Jiujitsu. Ausente = zero. */
  finishes?: number;
  title?: string;
};

export const rankedFighters: RankedFighter[] = [
  // Kombat Taekwondo — feminino
  { name: "Silmara Batista", modality: "Taekwondo", division: "Fin (-54 kg)", rank: 2, wins: 1, losses: 0 },
  { name: "Natalia Vilella", modality: "Taekwondo", division: "Fly (-58 kg)", rank: 1, wins: 3, losses: 0, finishes: 3, title: "Campeã mundial" },
  { name: "Nathalia Dinis", modality: "Taekwondo", division: "Fly (-58 kg)", rank: 2, wins: 4, losses: 0, finishes: 1 },
  { name: "Talisca Reis", modality: "Taekwondo", division: "Fly (-58 kg)", rank: 4, wins: 1, losses: 1 },
  { name: "Luyne Ulguim", modality: "Taekwondo", division: "Fly (-58 kg)", rank: 7, wins: 0, losses: 1 },
  { name: "Victoria Lima", modality: "Taekwondo", division: "Fly (-58 kg)", rank: 7, wins: 0, losses: 1 },
  { name: "Ana Shalony", modality: "Taekwondo", division: "Fly (-58 kg)", rank: 7, wins: 0, losses: 1 },
  { name: "Luzia Karen", modality: "Taekwondo", division: "Fly (-58 kg)", rank: 7, wins: 0, losses: 1 },
  { name: "Larissa Concalves", modality: "Taekwondo", division: "Bantam (-63 kg)", rank: 1, wins: 0, losses: 1 },
  { name: "Julia Penfield Vasconcelos", modality: "Taekwondo", division: "Feather (-68 kg)", rank: 5, wins: 0, losses: 1 },
  { name: "Kamila Fernandes", modality: "Taekwondo", division: "Feather (-68 kg)", rank: 5, wins: 0, losses: 1 },
  // Kombat Taekwondo — masculino
  { name: "Kelvyn Franco", modality: "Taekwondo", division: "Bantam (-63 kg)", rank: 1, wins: 1, losses: 0 },
  { name: "Christoffer Leite", modality: "Taekwondo", division: "Bantam (-63 kg)", rank: 2, wins: 0, losses: 1 },
  { name: "Romenig Hervano", modality: "Taekwondo", division: "Feather (-68 kg)", rank: 3, wins: 2, losses: 1 },
  { name: "Wander da Silva (Macksuel)", modality: "Taekwondo", division: "Feather (-68 kg)", rank: 5, wins: 1, losses: 2 },
  { name: "Paulo Frutuoso", modality: "Taekwondo", division: "Feather (-68 kg)", rank: 7, wins: 1, losses: 0 },
  { name: "Bruno Santos", modality: "Taekwondo", division: "Feather (-68 kg)", rank: 9, wins: 0, losses: 1 },
  { name: "Ricardo Mendes", modality: "Taekwondo", division: "Feather (-68 kg)", rank: 9, wins: 0, losses: 1 },
  { name: "Romenig Hervano", modality: "Taekwondo", division: "Light (-74 kg)", rank: 4, wins: 0, losses: 1 },
  { name: "Felipe Luiz (Teixeira)", modality: "Taekwondo", division: "Welter (-80 kg)", rank: 5, wins: 1, losses: 2 },
  { name: "Sergio Virginio", modality: "Taekwondo", division: "Welter (-80 kg)", rank: 8, wins: 0, losses: 1 },
  { name: "Kaio Brito", modality: "Taekwondo", division: "Welter (-80 kg)", rank: 8, wins: 0, losses: 1 },
  { name: "Elvis Silva", modality: "Taekwondo", division: "Welter (-80 kg)", rank: 8, wins: 0, losses: 1 },
  { name: "Vinicius Armani", modality: "Taekwondo", division: "Welter (-80 kg)", rank: 8, wins: 0, losses: 1 },
  { name: "Michael Santos Pereira", modality: "Taekwondo", division: "Welter (-80 kg)", rank: 8, wins: 0, losses: 1 },
  { name: "Emanuel Santos", modality: "Taekwondo", division: "Welter (-80 kg)", rank: 8, wins: 0, losses: 1 },
  { name: "Leandro Rodrigo (de Oliveira)", modality: "Taekwondo", division: "Middle (-87 kg)", rank: 2, wins: 1, losses: 2 },
  { name: "Gustavo Silva", modality: "Taekwondo", division: "Middle (-87 kg)", rank: 5, wins: 0, losses: 1 },
  // Kombat Jiujitsu
  { name: "Amanda Quirino", modality: "Jiujitsu", division: "-68 kg", rank: 2, wins: 0, losses: 1 },
  { name: "Pablo Silva", modality: "Jiujitsu", division: "-74 kg", rank: 1, wins: 1, losses: 0, finishes: 1 },
  { name: "Samuel Poiares", modality: "Jiujitsu", division: "-74 kg", rank: 1, wins: 1, losses: 0, finishes: 1 },
  { name: "Pedro Sales", modality: "Jiujitsu", division: "-74 kg", rank: 2, wins: 0, losses: 1 },
  { name: "Vinicius Tierra", modality: "Jiujitsu", division: "-74 kg", rank: 2, wins: 0, losses: 1 },
  { name: "Carlos Eduardo Ennes", modality: "Jiujitsu", division: "-80 kg", rank: 1, wins: 1, losses: 0 },
  { name: "Daniel Hidemi", modality: "Jiujitsu", division: "-80 kg", rank: 2, wins: 0, losses: 1 },
  { name: "Ytalo Goncalves", modality: "Jiujitsu", division: "-87 kg", rank: 1, wins: 1, losses: 0 },
  { name: "Julio Martinez", modality: "Jiujitsu", division: "-87 kg", rank: 2, wins: 0, losses: 1 },
];

export const RANKING_UPDATED_AT = "25/10/2026";

export type NewsItem = {
  date: string;
  tag: string;
  title: string;
  excerpt: string;
};

export const featuredNews = {
  date: "2026-10-10",
  tag: "Destaque",
  title: "A busca pelo nocaute e a precisão dos golpes no Kombat Taekwondo",
  excerpt:
    "A modalidade que abre a temporada 2027 mudou a forma de pontuar: o combate não para a cada golpe e a leitura de distância virou a principal arma dos atletas.",
  image: "/images/fight-night.jpg",
};

export const news: NewsItem[] = [
  {
    date: "2026-10-05",
    tag: "Seletivas",
    title: "Inscrições abertas para as seletivas nacionais da temporada 2027",
    excerpt: "Vagas para as quatro modalidades em oito estados.",
  },
  {
    date: "2026-09-28",
    tag: "Arbitragem",
    title: "Clube de Árbitros realiza treinamento semestral de atualização de regras",
    excerpt: "Encontro obrigatório para oficiais convocados.",
  },
  {
    date: "2026-09-21",
    tag: "Internacional",
    title: "Kun Khmer estreia card internacional em evento no Brasil",
    excerpt: "Card misto reúne atletas do Brasil e do sudeste asiático.",
  },
];

export const stats = [
  { value: "04", label: "Quatro Modalidades do Kombat" },
  { value: "120+", label: "Clubes" },
  { value: "500+", label: "Atletas" },
];

export const licensingBenefits = [
  "Acesso ao Ranking Oficial",
  "Direito de disputa em eventos amadores e seletivas — gratuito",
  "Selo oficial para academias e centros de treinamento sediarem eventos preparatórios",
  "Chancela exclusiva de Centro Oficial Kombat",
  "Inscrição com prioridade de chaveamento",
  "Material didático de arbitragem oficial",
  "Direito de sediar eventos",
];

export const licensingPlans = [
  { name: "Licença Global", price: "US$ 100", detail: "Registro oficial no Kombat Global", highlight: true },
  { name: "Licença Brasil", price: "US$ 40", detail: "Registro oficial no Kombat Brasil", highlight: false },
];

export const refereeBenefits = [
  "Certificação específica na modalidade",
  "Remuneração padronizada",
  "Treinamento semestral de atualização de regras",
  "Camisa oficial de arbitragem",
];

export const navItems = [
  { n: "01", label: "Início", href: "#inicio" },
  { n: "02", label: "Modalidades", href: "#modalidades" },
  { n: "03", label: "Regras", href: "#regras" },
  { n: "04", label: "Eventos", href: "#eventos" },
  { n: "05", label: "Atletas", href: "#atletas" },
  { n: "06", label: "Notícias", href: "#noticias" },
  { n: "07", label: "Filiação", href: "#licenciamento" },
  { n: "08", label: "Contato", href: "#contato" },
];

const monthShort = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  timeZone: "UTC",
});

const monthLong = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const weekdayLong = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  timeZone: "UTC",
});

const asDate = (iso: string) => new Date(`${iso}T12:00:00Z`);

export const dayMonth = (iso: string) =>
  monthShort.format(asDate(iso)).replace(".", "").toUpperCase();

export const fullDate = (iso: string) => monthLong.format(asDate(iso));

export const weekday = (iso: string) =>
  weekdayLong.format(asDate(iso)).replace("-feira", "");
