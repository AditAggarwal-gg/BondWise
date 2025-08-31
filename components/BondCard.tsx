'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Bond } from '@/types/bond';
import { TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Modal } from '@/components/ui/modal';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';

interface BondCardProps {
  bond: Bond;
  onBuy: (bond: Bond, fraction: number) => void;
  onSell: (bond: Bond, fraction: number) => void;
}

export function BondCard({ bond, onBuy, onSell }: BondCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fraction, setFraction] = useState(1);
  const [action, setAction] = useState<'buy' | 'sell' | null>(null);

  // Generate mini chart data
  const generateMiniChartData = () => {
    const data = [];
    const baseYield = calculateYTM();
    
    for (let i = 0; i < 7; i++) {
      data.push({
        day: i + 1, // Start from day 1
        yield: Number((baseYield + (Math.random() - 0.5) * 0.5).toFixed(2)) // Ensure it's a number
      });
    }
    
    return data;
  };

  const calculateYTM = () => {
    const yearsToMaturity = new Date(bond.maturityDate).getFullYear() - new Date().getFullYear();
    return ((bond.faceValue - bond.currentPrice) / bond.currentPrice) * (1 / yearsToMaturity) * 100 + bond.couponRate;
  };

  const getRatingColor = (rating: string) => {
    if (rating.startsWith('AAA')) return 'bg-green-100 text-green-800';
    if (rating.startsWith('AA')) return 'bg-blue-100 text-blue-800';
    if (rating.startsWith('A')) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const formatMaturityDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short'
    });
  };

  const handleAction = () => {
    if (action === 'buy') {
      onBuy(bond, fraction);
    } else if (action === 'sell') {
      onSell(bond, fraction);
    }
    setIsModalOpen(false);
  };

  const miniChartData = generateMiniChartData();

  return (
    <Card className="hover:shadow-lg transition-all duration-200 hover:-translate-y-1 border-l-4 border-l-blue-500">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-lg text-gray-900 mb-1">{bond.issuer}</h3>
            <p className="text-sm text-gray-500">{bond.isin}</p>
          </div>
          <Badge className={getRatingColor(bond.creditRating)}>
            {bond.creditRating}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {calculateYTM().toFixed(2)}%
            </div>
            <p className="text-xs text-gray-600">Yield to Maturity</p>
          </div>
          
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600 mb-1">
              ₹{bond.currentPrice}
            </div>
            <p className="text-xs text-gray-600">Current Price</p>
          </div>
        </div>

        {/* Mini Yield Chart - Fixed version */}
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm font-medium text-gray-700">7-Day Yield Trend</h4>
            <TrendingUp className="h-4 w-4 text-blue-500" />
          </div>
          
          {/* Fix: Give explicit height to parent container */}
          <div style={{ width: '100%', height: '64px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={miniChartData}>
                {/* Add XAxis and YAxis - required for proper rendering */}
                <XAxis hide dataKey="day" />
                <YAxis hide domain={['dataMin - 0.1', 'dataMax + 0.1']} />
                <Line 
                  type="monotone" 
                  dataKey="yield" 
                  stroke="#3B82F6" 
                  strokeWidth={2}
                  dot={false}
                  activeDot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          
          <p className="text-xs text-gray-500 mt-1 text-center">
            Last updated: {new Date().toLocaleTimeString('en-IN', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-gray-500" />
              <span className="text-gray-600">Coupon</span>
            </div>
            <span className="font-medium">{bond.couponRate}%</span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-gray-500" />
              <span className="text-gray-600">Sector</span>
            </div>
            <Badge variant="outline">{bond.sector}</Badge>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4 text-gray-500" />
              <span className="text-gray-600">Maturity</span>
            </div>
            <span className="font-medium">{formatMaturityDate(bond.maturityDate)}</span>
          </div>
        </div>
        
        {bond.lastUpdated && (
          <div className="flex items-center justify-center space-x-2 text-xs text-green-600 bg-green-50 rounded-lg py-2">
            <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Price updated {bond.lastUpdated.toLocaleTimeString()}</span>
          </div>
        )}
        
        <div className="flex space-x-2">
          <Link href={`/bond/${bond.isin}`}>
            <Button className="w-full group">
              View Details & Trade
              <TrendingUp className="ml-2 h-4 w-4 group-hover:scale-110 transition-transform" />
            </Button>
          </Link>
          <Button 
            onClick={() => { setAction('buy'); setIsModalOpen(true); }} 
            className="w-full bg-green-500 hover:bg-green-600 text-white"
          >
            Buy
          </Button>
          <Button 
            onClick={() => { setAction('sell'); setIsModalOpen(true); }} 
            className="w-full bg-red-500 hover:bg-red-600 text-white"
          >
            Sell
          </Button>
        </div>
      </CardContent>

      {/* Modal */}
      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)}>
          <h2 className="text-lg font-semibold mb-4">{action === 'buy' ? 'Buy Bond' : 'Sell Bond'}</h2>
          <p className="text-sm text-gray-700 mb-4">{bond.issuer} ({bond.isin})</p>
          <div className="flex items-center space-x-2 mb-4">
            <label className="text-sm text-gray-600">
              Fraction:
              <input
                type="number"
                value={fraction}
                onChange={(e) => setFraction(parseFloat(e.target.value))}
                min="0.1"
                max="1"
                step="0.1"
                className="ml-2 p-2 border rounded-md"
              />
            </label>
          </div>
          <div className="flex justify-end space-x-2">
            <Button 
              onClick={handleAction} 
              className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white"
            >
              Confirm
            </Button>
            <Button 
              onClick={() => setIsModalOpen(false)} 
              className="w-full sm:w-auto bg-gray-300 hover:bg-gray-400"
            >
              Cancel
            </Button>
          </div>
        </Modal>
      )}
    </Card>
  );
}
