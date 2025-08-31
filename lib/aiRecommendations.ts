import { Bond } from '@/types/bond';
import { mockBonds } from './mockData';

export interface RecommendationCriteria {
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';
  investmentAmount: number;
  timeHorizon: number; // years
  sectorPreference?: string;
}

export function generateRecommendations(criteria: RecommendationCriteria): Bond[] {
  let filteredBonds = [...mockBonds];
  
  // Filter by risk tolerance based on credit rating
  switch (criteria.riskTolerance) {
    case 'conservative':
      filteredBonds = filteredBonds.filter(bond => 
        bond.creditRating.startsWith('AAA')
      );
      break;
    case 'moderate':
      filteredBonds = filteredBonds.filter(bond => 
        bond.creditRating.startsWith('AA')
      );
      break;
    case 'aggressive':
      // Include all bonds for aggressive investors
      break;
  }
  
  // Filter by sector preference
  if (criteria.sectorPreference && criteria.sectorPreference !== 'all') {
    filteredBonds = filteredBonds.filter(bond => 
      bond.sector === criteria.sectorPreference
    );
  }
  
  // Filter by time horizon (match maturity roughly with investment horizon)
  const targetMaturityYear = new Date().getFullYear() + criteria.timeHorizon;
  filteredBonds = filteredBonds.filter(bond => {
    const bondMaturityYear = new Date(bond.maturityDate).getFullYear();
    return Math.abs(bondMaturityYear - targetMaturityYear) <= 2;
  });
  
  // Sort by yield (descending) and return top 3
  return filteredBonds
    .sort((a, b) => {
      const yieldA = calculateYTM(a);
      const yieldB = calculateYTM(b);
      return yieldB - yieldA;
    })
    .slice(0, 3);
}

function calculateYTM(bond: Bond): number {
  const yearsToMaturity = new Date(bond.maturityDate).getFullYear() - new Date().getFullYear();
  return ((bond.faceValue - bond.currentPrice) / bond.currentPrice) * (1 / yearsToMaturity) * 100 + bond.couponRate;
}

export const mockUserPreferences: RecommendationCriteria = {
  riskTolerance: 'conservative',
  investmentAmount: 50000,
  timeHorizon: 3,
  sectorPreference: 'Banking'
};