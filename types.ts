
export enum ContributionType {
  SCIENTIFIC_RESEARCH = 'Pesquisa científica',
  TECH_DEVELOPMENT = 'Desenvolvimento tecnológico',
  INFRASTRUCTURE = 'Infraestrutura e hardware',
  ENTREPRENEURSHIP = 'Empreendedorismo',
  GOVERNANCE = 'Governança e políticas públicas',
  ETHICS_REGULATION = 'Ética e regulação',
  EDUCATION = 'Educação e formação',
  CULTURE_COMMUNICATION = 'Comunicação e cultura',
  SOCIAL_APPLICATIONS = 'Aplicações sociais e humanitárias'
}

export enum PredominantRole {
  RESEARCHER = 'Pesquisador(a)',
  ENGINEER = 'Engenheiro(a)',
  ENTREPRENEUR = 'Empreendedor(a)',
  EXECUTIVE = 'Executivo(a)',
  REGULATOR = 'Regulador(a)',
  PHILOSOPHER = 'Filósofo(a) / Pensador(a)',
  EDUCATOR = 'Educador(a)',
  ARTIST = 'Artista / Criador(a)'
}

export enum AgeGroup {
  UNDER_35 = 'Até 35',
  THIRTY_SIX_TO_FIFTY = '36–50',
  FIFTY_ONE_TO_SIXTY_FIVE = '51–65',
  OVER_65 = 'Acima de 65'
}

export enum GeographicRegion {
  NORTH_AMERICA = 'América do Norte',
  EUROPE = 'Europa',
  LATIN_AMERICA = 'América Latina',
  AFRICA = 'África',
  ASIA = 'Ásia',
  MIDDLE_EAST = 'Oriente Médio',
  OCEANIA = 'Oceania'
}

export interface TimelineEvent {
  year: string;
  description: string;
}

export interface Person {
  id: string;
  name: string;
  imageUrl: string;
  age?: number;
  ageGroup: AgeGroup;
  nationality: string;
  region: GeographicRegion;
  mainArea: string;
  contributionType: ContributionType[];
  role: PredominantRole;
  description: string;
  institution: string;
  impactYears: string;
  connections?: string[];
  timeline?: TimelineEvent[];
  // Novos campos de profundidade
  strategicImpact?: string;
  ethicalStakes?: string;
  futureVision?: string;
  keyConcepts?: string[];
  // New Expanded Fields
  primarySector?: string;
  organizationNature?: string;
  aiArea?: string;
  techParadigm?: string;
  actionLayer?: string;
  aiGeneration?: string;
  impactScale?: string;
  businessModel?: string;
  ethicalApproach?: string;
  democratizationFocus?: string;
  background?: string;
  controversyLevel?: string;
  innovationType?: string;
}

export interface Filters {
  search: string;
  ageGroup: AgeGroup | 'All';
  contributionType: ContributionType | 'All';
  region: GeographicRegion | 'All';
  role: PredominantRole | 'All';
}
