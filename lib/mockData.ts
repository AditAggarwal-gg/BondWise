import { Bond } from '@/types/bond';

export const mockBonds: Bond[] = [
  {
    isin: "IN0001HDFC23",
    issuer: "HDFC Bank",
    couponRate: 7.25,
    faceValue: 1000,
    currentPrice: 980,
    creditRating: "AAA",
  maturityDate: "2030-03-15",
    sector: "Banking"
  },
  {
    isin: "IN0002RELI24",
    issuer: "Reliance Industries",
    couponRate: 8.1,
    faceValue: 1000,
    currentPrice: 1025,
    creditRating: "AA+",
  maturityDate: "2028-11-01",
    sector: "Energy"
  },
  {
    isin: "IN0003INFY25",
    issuer: "Infosys Limited",
    couponRate: 6.8,
    faceValue: 1000,
    currentPrice: 995,
    creditRating: "AA+",
  maturityDate: "2029-08-20",
    sector: "Technology"
  },
  {
    isin: "IN0004TATA26",
    issuer: "Tata Steel",
    couponRate: 8.5,
    faceValue: 1000,
    currentPrice: 1010,
    creditRating: "AA",
  maturityDate: "2027-12-10",
    sector: "Steel"
  },
  {
    isin: "IN0005ICICI27",
    issuer: "ICICI Bank",
    couponRate: 7.4,
    faceValue: 1000,
    currentPrice: 985,
    creditRating: "AAA",
  maturityDate: "2031-05-25",
    sector: "Banking"
  },
  {
    isin: "IN0006MAHINDRA28",
    issuer: "Mahindra Finance",
    couponRate: 9.2,
    faceValue: 1000,
    currentPrice: 1040,
    creditRating: "AA-",
    maturityDate: new Date("2026-09-15"),
    sector: "Financial Services"
  },
  {
    isin: 'INE535H07CG4',
    name: 'SMFG India Credit Company Ltd #4',
    issuer: 'SMFG India Credit Company',
    issueSize: 50000000,
    yield: 8.5,
    couponRate: 8.3,
    maturityDate: new Date('2025-09-30'),
    creditRating: 'ICRA AA+',
    currentPrice: 980,
    faceValue: 1000,
  },
  {
    isin: 'INE1234567890',
    name: 'Example Bond #1',
    issuer: 'Example Issuer',
    issueSize: 100000000,
    yield: 7.2,
    couponRate: 7.0,
    maturityDate: new Date('2026-12-31'),
    creditRating: 'CRISIL AAA',
    currentPrice: 950,
    faceValue: 1000,
  }
];

export const awarenessFactoids = [
  {
    title: "Higher Returns than FDs",
    content: "Corporate bonds typically offer 1-3% higher returns than fixed deposits while maintaining relatively low risk.",
    impact: "₹1,00,000 invested in bonds vs FDs can earn ₹15,000-45,000 more over 5 years"
  },
  {
    title: "Diversification Benefits",
    content: "Bonds provide excellent portfolio diversification, often moving inversely to equity markets.",
    impact: "Adding 20-30% bonds can reduce portfolio volatility by up to 40%"
  },
  {
    title: "Tax Efficiency",
    content: "Long-term bond gains (>3 years) are taxed at 20% with indexation benefits, often better than FD taxation.",
    impact: "Can save 10-15% in taxes compared to traditional fixed deposits"
  },
  {
    title: "Credit Rating Protection",
    content: "AAA and AA+ rated bonds have historically shown default rates of less than 0.1% over 10 years.",
    impact: "Similar safety to bank FDs but with higher returns"
  },
  {
    title: "Liquidity Advantage",
    content: "Unlike traditional FDs, bonds can be traded in secondary markets before maturity without penalty.",
    impact: "Access your money when needed without losing accrued interest"
  }
];