import { Person, ContributionType, GeographicRegion, PredominantRole } from '../types';

export interface TrendAnalysis {
  timeframe: string;
  trend: 'ascending' | 'descending' | 'stable';
  confidence: number;
  projectedValue: number;
  explanation: string;
}

export interface PredictiveInsights {
  overallTrajectory: TrendAnalysis;
  risingStars: Person[];
  decliningInfluence: Person[];
  emergingClusters: {
    contributionType: ContributionType;
    growthRate: number;
    keyPlayers: Person[];
  }[];
  regionalShifts: {
    region: GeographicRegion;
    influenceChange: number;
    explanation: string;
  }[];
  riskFactors: string[];
  opportunityAreas: string[];
}

export interface FutureProjection {
  year: number;
  totalInfluencers: number;
  keyMetrics: {
    [key: string]: number;
  };
  dominantThemes: ContributionType[];
}

export const analyzePredictiveTrends = (people: Person[]): PredictiveInsights => {
  // Calculate weights based on various factors
  const calculateInfluenceScore = (person: Person): number => {
    let score = 0;
    
    // Age factor (younger = higher growth potential)
    if (person.age && person.age < 35) score += 3;
    else if (person.age && person.age < 50) score += 2;
    else if (person.age && person.age > 65) score -= 1;
    
    // Organization nature (Startups/Scale-ups have higher volatility)
    if (person.organizationNature?.includes('Startup') || person.organizationNature?.includes('Scale-up')) {
      score += 2; // High growth potential but also high risk
    }
    
    // Regional diversity bonus (Global South representation)
    if ([GeographicRegion.AFRICA, GeographicRegion.LATIN_AMERICA, GeographicRegion.MIDDLE_EAST].includes(person.region)) {
      score += 1.5; // Emerging markets advantage
    }
    
    // Innovation type weighting
    if (person.innovationType?.includes('Framework') || person.innovationType?.includes('Conceptual')) {
      score += 1; // Foundational work tends to grow in influence
    }
    
    // Controversy factor (negative correlation with long-term influence)
    if (person.controversyLevel === 'Alto') score -= 2;
    else if (person.controversyLevel === 'Médio') score -= 1;
    
    // Ethical approach (anthropocentric approaches may have sustainability advantage)
    if (person.ethicalApproach?.includes('Antropocêntrica')) score += 1;
    
    // Business model diversification
    if (person.businessModel?.includes('Híbrido')) score += 1;
    
    return Math.max(0, score);
  };

  // Calculate current influence scores
  const scoredPeople = people.map(person => ({
    ...person,
    influenceScore: calculateInfluenceScore(person)
  }));

  // Identify rising stars (high growth potential)
  const risingStars = scoredPeople
    .filter(p => p.influenceScore > 2)
    .sort((a, b) => b.influenceScore - a.influenceScore)
    .slice(0, 15);

  // Identify declining influence (older generation, high controversy, etc.)
  const decliningInfluence = scoredPeople
    .filter(p => p.influenceScore < 1 && p.age && p.age > 55)
    .sort((a, b) => a.influenceScore - b.influenceScore)
    .slice(0, 10);

  // Analyze contribution type clusters
  const contributionClusters = Object.values(ContributionType).map(type => {
    const clusterPeople = people.filter(p => p.contributionType.includes(type));
    const avgScore = clusterPeople.reduce((sum, p) => sum + calculateInfluenceScore(p), 0) / clusterPeople.length;
    const growthPotential = clusterPeople.filter(p => calculateInfluenceScore(p) > 2).length;
    
    return {
      contributionType: type,
      growthRate: growthPotential / clusterPeople.length,
      keyPlayers: clusterPeople
        .sort((a, b) => calculateInfluenceScore(b) - calculateInfluenceScore(a))
        .slice(0, 3)
    };
  }).filter(cluster => cluster.keyPlayers.length > 0);

  // Regional analysis
  const regionalAnalysis = Object.values(GeographicRegion).map(region => {
    const regionPeople = people.filter(p => p.region === region);
    const avgScore = regionPeople.reduce((sum, p) => sum + calculateInfluenceScore(p), 0) / regionPeople.length;
    const youngLeaders = regionPeople.filter(p => p.age && p.age < 40).length;
    
    let influenceChange = 0;
    let explanation = '';
    
    if (youngLeaders / regionPeople.length > 0.4) {
      influenceChange = 15; // Growing influence
      explanation = 'Alta proporção de líderes jovens indica crescimento futuro';
    } else if (regionPeople.some(p => p.age && p.age > 65)) {
      influenceChange = -10; // Declining influence
      explanation = 'Presença significativa de líderes mais velhos sugere estagnação';
    }
    
    return { region, influenceChange, explanation };
  });

  // Risk factors identification
  const riskFactors = [
    'Concentração excessiva em hardware proprietário',
    'Falta de diversidade regional nas áreas éticas',
    'Dependência de poucas grandes corporações',
    'Baixa representação feminina em papéis técnicos'
  ];

  // Opportunity areas
  const opportunityAreas = [
    'Expansão da IA em saúde pública (especialmente América Latina)',
    'Democratização de modelos linguísticos africanos',
    'IA para mitigação climática',
    'Governança ética descentralizada'
  ];

  return {
    overallTrajectory: {
      timeframe: '2026-2030',
      trend: 'ascending',
      confidence: 85,
      projectedValue: people.length * 1.3, // 30% growth projection
      explanation: 'Crescimento impulsionado por adoção acelerada e novos players emergentes'
    },
    risingStars,
    decliningInfluence,
    emergingClusters: contributionClusters.sort((a, b) => b.growthRate - a.growthRate).slice(0, 5),
    regionalShifts: regionalAnalysis.filter(r => r.influenceChange !== 0),
    riskFactors,
    opportunityAreas
  };
};

export const generateFutureProjections = (people: Person[], years: number = 5): FutureProjection[] => {
  const projections: FutureProjection[] = [];
  const baseCount = people.length;
  
  // Growth rate assumptions
  const annualGrowthRates = [0.08, 0.12, 0.15, 0.12, 0.08]; // Slowing growth over time
  
  for (let i = 1; i <= years; i++) {
    const growthFactor = 1 + annualGrowthRates[i-1];
    const projectedCount = Math.round(baseCount * Math.pow(growthFactor, i));
    
    // Calculate theme distribution evolution
    const themeDistribution: Record<string, number> = {};
    Object.values(ContributionType).forEach(type => {
      const currentCount = people.filter(p => p.contributionType.includes(type)).length;
      // Assume emerging themes grow faster
      const growthMultiplier = type.includes('Ética') || type.includes('Social') ? 1.5 : 1.2;
      themeDistribution[type] = Math.round(currentCount * Math.pow(growthMultiplier, i));
    });
    
    projections.push({
      year: 2025 + i,
      totalInfluencers: projectedCount,
      keyMetrics: {
        ...themeDistribution,
        'averageAge': people.reduce((sum, p) => sum + (p.age || 45), 0) / people.length + i, // Aging population
        'globalSouthRepresentation': people.filter(p => 
          [GeographicRegion.AFRICA, GeographicRegion.LATIN_AMERICA].includes(p.region)
        ).length * 1.25 // Increasing representation
      },
      dominantThemes: Object.entries(themeDistribution)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 3)
        .map(([theme]) => theme as ContributionType)
    });
  }
  
  return projections;
};

export const identifyKeyTransitions = (people: Person[]): {
  paradigmShifts: string[];
  leadershipChanges: string[];
  technologicalConvergence: string[];
} => {
  const aiGenerativeCount = people.filter(p => p.aiGeneration?.includes('Era Generativa')).length;
  const openSourceCount = people.filter(p => p.techParadigm?.includes('Open Source')).length;
  const youngLeaders = people.filter(p => p.age && p.age < 40);
  
  return {
    paradigmShifts: [
      `Transição de modelos proprietários para ecossistemas híbridos (${Math.round((openSourceCount/people.length)*100)}% já adotando)`,
      `Ascensão da IA generativa como paradigma dominante (${Math.round((aiGenerativeCount/people.length)*100)}% dos influenciadores)`,
      `Convergência hardware-software-emergente em edge computing`
    ],
    leadershipChanges: [
      `${youngLeaders.length} líderes abaixo de 40 anos indicam renovação geracional iminente`,
      'Transferência de poder de instituições tradicionais para startups de IA',
      'Emergência de líderes do Sul Global em governança ética'
    ],
    technologicalConvergence: [
      'Fusão de IA com biotecnologia (ex: descoberta de fármacos)',
      'Integração de IA com robótica física (humanoides, logística)',
      'Convergência de computação quântica com modelos de aprendizado profundo'
    ]
  };
};