
import { 
  AgeGroup, 
  GeographicRegion, 
  ContributionType, 
  PredominantRole, 
  Person 
} from './types';

export const INITIAL_PEOPLE: Person[] = [
  {
    id: 'sam-altman',
    name: 'Sam Altman',
    institution: 'OpenAI',
    description: 'Arquiteto da maior transição tecnológica da década, liderando a OpenAI desde um laboratório de pesquisa até se tornar o epicentro da IA Generativa global.',
    strategicImpact: 'Fundamental para entender a centralização do poder computacional e o debate sobre Inteligência Artificial Geral (AGI).',
    ethicalStakes: 'Enfrenta o dilema do alinhamento e o impacto socioeconômico da automação em massa.',
    futureVision: 'Um futuro onde o custo da inteligência cai drasticamente até 2030.',
    keyConcepts: ['AGI', 'Scaling Laws', 'Superalignment'],
    mainArea: 'Modelos de Linguagem e AGI',
    imageUrl: '',
    ageGroup: AgeGroup.THIRTY_SIX_TO_FIFTY,
    nationality: 'Estadunidense',
    region: GeographicRegion.NORTH_AMERICA,
    contributionType: [ContributionType.ENTREPRENEURSHIP, ContributionType.TECH_DEVELOPMENT],
    role: PredominantRole.EXECUTIVE,
    impactYears: '2022 - Presente',
    timeline: [{ year: '2022', description: 'Lançamento do ChatGPT.' }]
  },
  {
    id: 'mira-murati',
    name: 'Mira Murati',
    institution: 'OpenAI',
    description: 'CTO da OpenAI, liderando o desenvolvimento técnico de modelos revolucionários como GPT-4, DALL-E e Sora.',
    strategicImpact: 'Fundamental para entender a implementação técnica e a segurança operacional de modelos de fronteira. Ela é a ponte entre a pesquisa e o produto.',
    ethicalStakes: 'Governança de modelos multimodais e mitigação de alucinações em sistemas de escala global.',
    futureVision: 'Sistemas de IA altamente confiáveis que funcionam como extensões cognitivas seguras.',
    keyConcepts: ['Multimodal AI', 'Model Governance', 'Safety-by-design'],
    mainArea: 'Engenharia e Governança de IA',
    imageUrl: '',
    ageGroup: AgeGroup.THIRTY_SIX_TO_FIFTY,
    nationality: 'Albanesa',
    region: GeographicRegion.EUROPE,
    contributionType: [ContributionType.TECH_DEVELOPMENT, ContributionType.GOVERNANCE],
    role: PredominantRole.EXECUTIVE,
    impactYears: '2022 - Presente',
    timeline: [{ year: '2022', description: 'Assunção do cargo de CTO.' }]
  },
  {
    id: 'ana-helena-ulbrich',
    name: 'Ana Helena Ulbrich',
    institution: 'NoHarm.ai',
    description: 'Pioneira no uso de IA para segurança do paciente, desenvolvendo algoritmos para hospitais públicos.',
    strategicImpact: 'Essencial para entender como a IA pode ser democratizada no SUS e em contextos de recursos limitados.',
    ethicalStakes: 'Viés em dados de saúde de populações sub-representadas.',
    futureVision: 'IA como camada de segurança invisível na saúde pública até 2030.',
    keyConcepts: ['IA na Saúde Pública', 'Algoritmos de Triagem'],
    mainArea: 'IA aplicada à Saúde',
    imageUrl: '',
    ageGroup: AgeGroup.UNDER_35,
    nationality: 'Brasileira',
    region: GeographicRegion.LATIN_AMERICA,
    contributionType: [ContributionType.SOCIAL_APPLICATIONS, ContributionType.TECH_DEVELOPMENT],
    role: PredominantRole.ENTREPRENEUR,
    impactYears: '2020 - Presente',
    timeline: [{ year: '2020', description: 'Fundação da NoHarm.' }]
  },
  {
    id: 'pelonomi-moiloa',
    name: 'Pelonomi Moiloa',
    institution: 'Lelapa AI',
    description: 'Lidera a criação de modelos de linguagem focados em dialetos africanos.',
    strategicImpact: 'Peça-chave na soberania tecnológica africana e inclusão linguística.',
    ethicalStakes: 'Descolonização de dados e proteção de patrimônios culturais.',
    futureVision: 'Interfaces de IA para as 2.000 línguas africanas.',
    keyConcepts: ['NLP para Baixos Recursos', 'Soberania Digital'],
    mainArea: 'Processamento de Linguagem Natural',
    imageUrl: '',
    ageGroup: AgeGroup.UNDER_35,
    nationality: 'Sul-Africana',
    region: GeographicRegion.AFRICA,
    contributionType: [ContributionType.SCIENTIFIC_RESEARCH, ContributionType.SOCIAL_APPLICATIONS],
    role: PredominantRole.RESEARCHER,
    impactYears: '2021 - Presente'
  },
  {
    id: 'demis-hassabis',
    name: 'Demis Hassabis',
    institution: 'Google DeepMind',
    description: 'Neurocientista que fundiu aprendizado de máquina com biologia para resolver problemas da ciência.',
    strategicImpact: 'Demonstrou que a IA é a ferramenta definitiva para a descoberta científica (AlphaFold).',
    ethicalStakes: 'Riscos de síntese biológica e governança de superinteligência.',
    futureVision: 'IA reduzindo o tempo de descoberta científica de décadas para meses.',
    keyConcepts: ['Protein Folding', 'Reinforcement Learning'],
    mainArea: 'IA para Descoberta Científica',
    imageUrl: '',
    ageGroup: AgeGroup.THIRTY_SIX_TO_FIFTY,
    nationality: 'Britânico',
    region: GeographicRegion.EUROPE,
    contributionType: [ContributionType.SCIENTIFIC_RESEARCH, ContributionType.TECH_DEVELOPMENT],
    role: PredominantRole.RESEARCHER,
    impactYears: '2010 - Presente'
  },
  {
    id: 'jensen-huang',
    name: 'Jensen Huang',
    institution: 'Nvidia',
    description: 'Transformou a Nvidia na base física obrigatória para todo o processamento de IA moderno.',
    strategicImpact: 'Controla o gargalo físico da inteligência artificial através das GPUs.',
    keyConcepts: ['GPU computing', 'Accelerated Computing'],
    mainArea: 'Hardware e Infraestrutura',
    imageUrl: '',
    ageGroup: AgeGroup.FIFTY_ONE_TO_SIXTY_FIVE,
    nationality: 'Taiwanês-Estadunidense',
    region: GeographicRegion.ASIA,
    contributionType: [ContributionType.INFRASTRUCTURE, ContributionType.ENTREPRENEURSHIP],
    role: PredominantRole.EXECUTIVE,
    impactYears: '2012 - Presente'
  }
];

// 94 nomes da lista original (TIME100 AI e outros relatórios)
const REMAINING_NAMES = [
  "Elon Musk", "Fidji Simo", "Mark Zuckerberg", "Andy Jassy", "Allie K. Miller", "Dario Amodei", "Strive Masiyiwa", "Cristiano Amon", "Liang Wenfeng", "Alexandr Wang", "Nat Friedman", "Ravi Kumar S.", "C.C. Wei", "David Holz", "Ren Zhengfei", "Steve Huffman", "Masayoshi Son", "Adam Evans", "Rene Haas", "Wang Xingxing", "Amnon Shashua", "Sundar Pichai", "Lisa Su", "Peggy Johnson", "Andrew Hopkins", "Nancy Xu", "Kate Kallot", "Jack Clark", "Raquel Urtasun", "Aidan Gomez", "Natasha Lyonne", "Refik Anadol", "Alex Blania", "Mike Krieger", "Maithra Raghu", "Rick Rubin", "Andy Parsons", "Navrina Singh", "David Ha", "Edwin Chen", "Priya Donti", "Alan Descoins", "Kakul Srivastava", "Brandon Tseng", "Denise Herzing", "Mitesh Khapra", "Rumman Chowdhury", "Abeba Birhane", "Margaret Mitchell", "Sneha Revanur", "Linda Dounia Rebeiz", "Grimes", "Ted Chiang", "Charlie Brooker", "Lilly Wachowski", "Joanne Jang", "Yoshua Bengio", "Jeffrey Dean", "Daniel Kokotajlo", "Yejin Choi", "Jakub Pachocki", "Jared Kaplan", "Karen Hao", "Pope Leo XIV", "Cynthia Breazeal", "Kyle Fish", "Josh Woodward", "Regina Barzilay", "Anton Korinek", "Hartmut Neven", "Latanya Sweeney", "Miles Congreve", "Heidy Khlaaf", "Benjamin Rosman", "Paola Ricaurte Quijano", "Ryoji Ikeda", "Dávid Jancsó", "Xue Lan", "Fei-Fei Li", "Lila Ibrahim", "Sandra Rivera", "Marsha Blackburn", "Jeffrey Kessler", "Joshua Kushner", "Paula Ingabire", "Bruce Reed", "Clara Chappaz", "Sheikh Tahnoun bin Zayed", "Chris Murphy", "Chase Lochmiller", "Elliston Berry", "Doug Matty", "Anna Eshoo", "Ted Lieu"
];

const getRegionForName = (name: string): GeographicRegion => {
  // Regras prioritárias para nomes conhecidos
  const latamNames = ["Ulbrich", "Paola", "Alan Descoins", "Ana Helena"];
  const africaNames = ["Masiyiwa", "Kate Kallot", "Pelonomi", "Rosman", "Ingabire"];
  const asiaNames = ["Wenfeng", "C.C. Wei", "Ren Zhengfei", "Masayoshi", "Xue Lan", "Fei-Fei Li"];
  const europeNames = ["Hassabis", "Brooker", "Ikeda", "Jancsó", "Chappaz"];
  const middleEastNames = ["Tahnoun", "Anadol", "Amnon"];

  if (latamNames.some(n => name.includes(n))) return GeographicRegion.LATIN_AMERICA;
  if (africaNames.some(n => name.includes(n))) return GeographicRegion.AFRICA;
  if (asiaNames.some(n => name.includes(n))) return GeographicRegion.ASIA;
  if (europeNames.some(n => name.includes(n))) return GeographicRegion.EUROPE;
  if (middleEastNames.some(n => name.includes(n))) return GeographicRegion.MIDDLE_EAST;
  
  return GeographicRegion.NORTH_AMERICA;
};

export const FULL_PEOPLE_LIST: Person[] = [
  ...INITIAL_PEOPLE,
  ...REMAINING_NAMES.map((name, idx) => ({
    id: `person-rem-${idx}`,
    name: name,
    institution: 'Instituição de Liderança em IA',
    description: 'Personalidade influente com contribuição estratégica para o desenvolvimento, regulação ou ética da Inteligência Artificial em 2025.',
    mainArea: 'Impacto Global de IA',
    imageUrl: '',
    ageGroup: AgeGroup.THIRTY_SIX_TO_FIFTY,
    nationality: 'Global',
    region: getRegionForName(name),
    contributionType: [ContributionType.TECH_DEVELOPMENT],
    role: name.includes("Regulador") || name.includes("Ministr") ? PredominantRole.REGULATOR : PredominantRole.RESEARCHER,
    impactYears: '2024 - 2025'
  }))
];
