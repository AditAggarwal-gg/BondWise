'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Bond } from '@/types/bond';
import { useEffect, useState } from 'react';

interface YieldChartProps {
  bond: Bond;
}

interface ChartData {
  date: string;
  yield: number;
  price: number;
}

export function YieldChart({ bond }: YieldChartProps) {
  const [chartData, setChartData] = useState<ChartData[]>([]);

  useEffect(() => {
    // Generate mock historical data
    const generateHistoricalData = () => {
      const data: ChartData[] = [];
      const today = new Date();
      
      for (let i = 29; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        
        // Simulate price fluctuations around current price
        const basePrice = bond.currentPrice;
        const priceVariation = (Math.random() - 0.5) * 50; // ±25 price variation
        const price = Math.max(950, Math.min(1050, basePrice + priceVariation));
        
        // Calculate yield based on price
        const yearsToMaturity = new Date(bond.maturityDate).getFullYear() - new Date().getFullYear();
        const yield_ = ((bond.faceValue - price) / price) * (1 / yearsToMaturity) * 100 + bond.couponRate;
        
        data.push({
          date: date.toISOString().split('T')[0],
          yield: Number(yield_.toFixed(2)),
          price: Math.round(price)
        });
      }
      
      return data;
    };

    if (bond) {
      setChartData(generateHistoricalData());
    }
  }, [bond]);

  const formatTooltipLabel = (label: string) => {
    return new Date(label).toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric'
    });
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border rounded-lg shadow-lg">
          <p className="font-medium">{formatTooltipLabel(label)}</p>
          <p className="text-blue-600">
            Yield: {payload[0].value}%
          </p>
          <p className="text-green-600">
            Price: ₹{payload[1]?.value || 'N/A'}
          </p>
        </div>
      );
    }
    return null;
  };

  if (!bond || chartData.length === 0) {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="p-3 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600 mb-1">--</div>
            <p className="text-xs text-gray-600">Loading...</p>
          </div>
          <div className="p-3 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600 mb-1">--</div>
            <p className="text-xs text-gray-600">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 text-center">
        <div className="p-3 bg-blue-50 rounded-lg">
          <div className="text-2xl font-bold text-blue-600 mb-1">
            {chartData.length > 0 ? chartData[chartData.length - 1].yield : '0'}%
          </div>
          <p className="text-xs text-gray-600">Current YTM</p>
        </div>
        <div className="p-3 bg-green-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600 mb-1">
            ₹{bond.currentPrice}
          </div>
          <p className="text-xs text-gray-600">Current Price</p>
        </div>
      </div>
      
      {/* CRITICAL FIX: Use explicit styling instead of Tailwind h-64 */}
      <div style={{ width: '100%', height: '300px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis 
              dataKey="date" 
              tickFormatter={(value) => {
                const date = new Date(value);
                return `${date.getMonth() + 1}/${date.getDate()}`;
              }}
              fontSize={12}
            />
            <YAxis 
              domain={['dataMin - 0.5', 'dataMax + 0.5']}
              tickFormatter={(value) => `${value}%`}
              fontSize={12}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="yield" 
              stroke="#3B82F6" 
              strokeWidth={3}
              dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#3B82F6', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <div className="text-center">
        <p className="text-xs text-gray-500">
          30-day yield to maturity trend • Last updated: {new Date().toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
}
