export interface Bond {
  isin: string;
  name: string; // Added name property
  couponRate: number;
  faceValue: number;
  currentPrice: number;
  creditRating: string;
  maturityDate: Date;
  sector?: string;
  rating?: string;
  lastUpdated?: Date;
  issuer?: string; // Added issuer property
  fraction?: number; // Added fraction property
}

export interface TradeOrder {
  bondIsin: string;
  type: 'buy' | 'sell';
  quantity: number;
  amount: number;
  userId: string;
  timestamp: Date;
}

export interface BondFilters {
  sector: string;
  rating: string;
  minYield: number;
  maxYield: number;
}