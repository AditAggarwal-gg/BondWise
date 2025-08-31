'use client';

import { Card, CardContent } from '@/components/ui/card';
import { useEffect, useState } from 'react';

export function PlatformStats() {
  const [stats, setStats] = useState({
    totalVolume: 0,
    activeBonds: 0,
    avgYield: 0,
    investors: 0
  });

  useEffect(() => {
    // Simulate live stats updates
    const interval = setInterval(() => {
      setStats({
        totalVolume: Math.floor(Math.random() * 1000000000) + 5000000000,
        activeBonds: Math.floor(Math.random() * 50) + 150,
        avgYield: Math.random() * 3 + 7,
        investors: Math.floor(Math.random() * 10000) + 25000
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Live Platform Statistics
          </h2>
          <p className="text-lg text-gray-600">
            Real-time data from the BondWise trading platform
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                ₹{(stats.totalVolume / 1000000000).toFixed(1)}B
              </div>
              <p className="text-sm text-gray-600">Total Trading Volume</p>
            </CardContent>
          </Card>
          
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {stats.activeBonds}
              </div>
              <p className="text-sm text-gray-600">Active Bonds</p>
            </CardContent>
          </Card>
          
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {stats.avgYield.toFixed(2)}%
              </div>
              <p className="text-sm text-gray-600">Average Yield</p>
            </CardContent>
          </Card>
          
          <Card className="text-center hover:shadow-lg transition-shadow">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-orange-600 mb-2">
                {stats.investors.toLocaleString()}
              </div>
              <p className="text-sm text-gray-600">Active Investors</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}