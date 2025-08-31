import { Bond } from '@/types/bond';

export function simulateWebSocket(onUpdate: (bond: Partial<Bond>) => void) {
  const interval = setInterval(() => {
    // Random bond ISIN from our mock data
    const isins = [
      "IN0001HDFC23",
      "IN0002RELI24", 
      "IN0003INFY25",
      "IN0004TATA26",
      "IN0005ICICI27",
      "IN0006MAHINDRA28"
    ];
    
    const randomIsin = isins[Math.floor(Math.random() * isins.length)];
    
    // Simulate small price changes
    const priceChange = (Math.random() - 0.5) * 20; // ±10 rupees
    const currentPrice = Math.max(950, Math.min(1050, 1000 + priceChange));
    
    onUpdate({
      isin: randomIsin,
      currentPrice: Math.round(currentPrice),
      lastUpdated: new Date()
    });
  }, 2000);

  return () => clearInterval(interval);
}