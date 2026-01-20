import { Person, ContributionType, PredominantRole, AgeGroup, GeographicRegion } from '../types';

export const parseCSVLine = (line: string): string[] => {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
};

export const fetchAndParsePeople = async (): Promise<Person[]> => {
  try {
    const response = await fetch('/pessoas.csv');
    const text = await response.text();

    const lines = text.split('\n');
    // Header: Nome,Instituição,Contribuição para a IA,Idade,vida,Setor Primário,Natureza da Organização,Área de IA...
    // We skip the header line
    const dataLines = lines.slice(1).filter(line => line.trim().length > 0);

    return dataLines.map((line, index) => {
      const cols = parseCSVLine(line);

      const name = cols[0] || 'Unknown';
      const institution = cols[1] || '';
      const contribution = cols[2] || '';
      const ageVal = parseInt(cols[3]) || 0;
      const biography = cols[4] || '';

      const primarySector = cols[5] || '';
      const organizationNature = cols[6] || '';
      const aiArea = cols[7] || 'Inteligência Artificial';
      const techParadigm = cols[8] || '';
      const actionLayer = cols[9] || '';
      const aiGeneration = cols[10] || '';
      const impactScale = cols[11] || '';
      const businessModel = cols[12] || '';
      const ethicalApproach = cols[13] || '';
      const democratizationFocus = cols[14] || '';
      const background = cols[15] || '';
      const controversyLevel = cols[16] || '';
      const innovationType = cols[17] || '';

      const strategicImpact = impactScale ? `${impactScale} - ${contribution}` : contribution;

      // Determine Age Group
      let ageGroup = AgeGroup.THIRTY_SIX_TO_FIFTY;
      if (ageVal > 0) {
        if (ageVal <= 35) ageGroup = AgeGroup.UNDER_35;
        else if (ageVal <= 50) ageGroup = AgeGroup.THIRTY_SIX_TO_FIFTY;
        else if (ageVal <= 65) ageGroup = AgeGroup.FIFTY_ONE_TO_SIXTY_FIVE;
        else ageGroup = AgeGroup.OVER_65;
      }

      // Determine Region based on biography/nationality keywords
      let region = GeographicRegion.NORTH_AMERICA;
      const bioLower = biography.toLowerCase();
      
      if (bioLower.includes('brasil') || bioLower.includes('argentin') || bioLower.includes('latino') || bioLower.includes('uruguai') || bioLower.includes('colombia')) {
        region = GeographicRegion.LATIN_AMERICA;
      } else if (bioLower.includes('africa') || bioLower.includes('nigeria') || bioLower.includes('senegal') || bioLower.includes('zimbabu') || bioLower.includes('ruanda') || bioLower.includes('quenia')) {
        region = GeographicRegion.AFRICA;
      } else if (bioLower.includes('china') || bioLower.includes('chinês') || bioLower.includes('chinesa') || bioLower.includes('india') || bioLower.includes('jap') || bioLower.includes('coreia') || bioLower.includes('taiwan') || bioLower.includes('asia')) {
        // Special check for "sino-americano" which usually implies US-based
        if (!bioLower.includes('americano') && !bioLower.includes('americana')) {
            region = GeographicRegion.ASIA;
        }
      } else if (bioLower.includes('israel') || bioLower.includes('arabe') || bioLower.includes('emirados') || bioLower.includes('turqui') || bioLower.includes('turco')) {
         // Similar check for "turco-americano"
         if (!bioLower.includes('americano') && !bioLower.includes('americana')) {
            region = GeographicRegion.MIDDLE_EAST;
         }
      } else if (bioLower.includes('europa') || bioLower.includes('reino unido') || bioLower.includes('britanic') || bioLower.includes('ingles') || bioLower.includes('france') || bioLower.includes('aleman') || bioLower.includes('espanho') || bioLower.includes('italian') || bioLower.includes('hungaro') || bioLower.includes('sueco')) {
        if (!bioLower.includes('americano') && !bioLower.includes('americana')) {
            region = GeographicRegion.EUROPE;
        }
      } else if (bioLower.includes('australia') || bioLower.includes('nova zelandia')) {
        region = GeographicRegion.OCEANIA;
      }

      // Determine Contribution Types
      const contributionTypes: ContributionType[] = [];
      const combinedInfo = (primarySector + ' ' + actionLayer + ' ' + aiArea + ' ' + contribution).toLowerCase();

      if (combinedInfo.includes('infraestrutura') || combinedInfo.includes('hardware') || combinedInfo.includes('chips') || combinedInfo.includes('nuvem') || combinedInfo.includes('cloud')) {
        contributionTypes.push(ContributionType.INFRASTRUCTURE);
      }
      if (combinedInfo.includes('investimento') || combinedInfo.includes('empreendedor') || combinedInfo.includes('negócio') || combinedInfo.includes('startup') || combinedInfo.includes('capital')) {
        contributionTypes.push(ContributionType.ENTREPRENEURSHIP);
      }
      if (combinedInfo.includes('pesquisa') || combinedInfo.includes('ciência') || combinedInfo.includes('acadêmico')) {
        contributionTypes.push(ContributionType.SCIENTIFIC_RESEARCH);
      }
      if (combinedInfo.includes('política') || combinedInfo.includes('governo') || combinedInfo.includes('regulação') || combinedInfo.includes('legisl')) {
        contributionTypes.push(ContributionType.GOVERNANCE);
      }
      if (combinedInfo.includes('ética') || combinedInfo.includes('segurança') || combinedInfo.includes('alinhamento') || combinedInfo.includes('risco')) {
        contributionTypes.push(ContributionType.ETHICS_REGULATION);
      }
      if (combinedInfo.includes('educação') || combinedInfo.includes('ensino')) {
        contributionTypes.push(ContributionType.EDUCATION);
      }
      if (combinedInfo.includes('arte') || combinedInfo.includes('cultura') || combinedInfo.includes('cinema') || combinedInfo.includes('música') || combinedInfo.includes('criativo')) {
        contributionTypes.push(ContributionType.CULTURE_COMMUNICATION);
      }
      if (combinedInfo.includes('social') || combinedInfo.includes('humanitário') || combinedInfo.includes('ativis')) {
        contributionTypes.push(ContributionType.SOCIAL_APPLICATIONS);
      }
      
      // Default if empty
      if (contributionTypes.length === 0) {
        contributionTypes.push(ContributionType.TECH_DEVELOPMENT);
      }

      // Infer role or use provided
      let role = PredominantRole.RESEARCHER;
      // You might want to map primarySector to role more intelligently if needed, 
      // but for now keeping the basic logic or refining it.
      const sectorLower = primarySector.toLowerCase();
      if (sectorLower.includes('negócio') || sectorLower.includes('infraestrutura') || sectorLower.includes('tech giant')) role = PredominantRole.ENTREPRENEUR; // Broadening for mapping
      if (organizationNature.toLowerCase().includes('tech giant') || organizationNature.toLowerCase().includes('startup')) role = PredominantRole.ENTREPRENEUR;
      if (sectorLower.includes('política') || sectorLower.includes('governo') || sectorLower.includes('regulação')) role = PredominantRole.REGULATOR;
      if (sectorLower.includes('pesquisa') || sectorLower.includes('academia')) role = PredominantRole.RESEARCHER;
      if (sectorLower.includes('arte') || sectorLower.includes('cultura')) role = PredominantRole.ARTIST;

      return {
        id: `csv-person-${index}`,
        name,
        institution,
        description: biography || contribution,
        mainArea: aiArea,
        imageUrl: '',
        age: ageVal,
        ageGroup,
        nationality: 'Global',
        region,
        contributionType: contributionTypes,
        role,
        impactYears: '2024-2025',
        strategicImpact,
        ethicalStakes: ethicalApproach,
        futureVision: 'Não especificado.',
        keyConcepts: [],
        primarySector,
        organizationNature,
        aiArea,
        techParadigm,
        actionLayer,
        aiGeneration,
        impactScale,
        businessModel,
        ethicalApproach,
        democratizationFocus,
        background,
        controversyLevel,
        innovationType
      };
    });
  } catch (error) {
    console.error("Failed to load CSV", error);
    return [];
  }
};
