'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Bond } from '@/types/bond';
import { generateRecommendations, RecommendationCriteria, mockUserPreferences } from '@/lib/aiRecommendations';
import { Brain, Target, Clock, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export function AIRecommendations() {
  const [criteria, setCriteria] = useState<RecommendationCriteria>(mockUserPreferences);
  const [recommendations, setRecommendations] = useState<Bond[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const generateRecs = async () => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    const recs = generateRecommendations(criteria);
    setRecommendations(recs);
    setIsLoading(false);
  };

  useEffect(() => {
    generateRecs();
  }, [criteria]);

  const calculateYTM = (bond: Bond) => {
    const yearsToMaturity = new Date(bond.maturityDate).getFullYear() - new Date().getFullYear();
    return ((bond.faceValue - bond.currentPrice) / bond.currentPrice) * (1 / yearsToMaturity) * 100 + bond.couponRate;
  };

  const getRatingColor = (rating: string) => {
    if (rating.startsWith('AAA')) return 'bg-green-100 text-green-800';
    if (rating.startsWith('AA')) return 'bg-blue-100 text-blue-800';
    if (rating.startsWith('A')) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <div className="space-y-6">
      {/* AI Criteria Input */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-3">
          <Brain className="h-5 w-5 text-purple-600" />
          <h3 className="font-semibold">AI Preference Settings</h3>
        </div>

        <div className="grid gap-4">
          <div>
            <Label className="text-sm font-medium">Risk Tolerance</Label>
            <Select
              value={criteria.riskTolerance}
              onValueChange={(value: any) => setCriteria({ ...criteria, riskTolerance: value })}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="conservative">Conservative (AAA only)</SelectItem>
                <SelectItem value="moderate">Moderate (AA+ and above)</SelectItem>
                <SelectItem value="aggressive">Aggressive (All ratings)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-sm font-medium">Investment Amount: ₹{criteria.investmentAmount.toLocaleString()}</Label>
            <Slider
              value={[criteria.investmentAmount]}
              onValueChange={(value) => setCriteria({ ...criteria, investmentAmount: value[0] })}
              min={5000}
              max={500000}
              step={5000}
              className="mt-2"
            />
          </div>

          <div>
            <Label className="text-sm font-medium">Time Horizon: {criteria.timeHorizon} years</Label>
            <Slider
              value={[criteria.timeHorizon]}
              onValueChange={(value) => setCriteria({ ...criteria, timeHorizon: value[0] })}
              min={1}
              max={10}
              step={1}
              className="mt-2"
            />
          </div>
        </div>
        
        <Button onClick={generateRecs} disabled={isLoading} className="w-full">
          {isLoading ? 'Generating AI Recommendations...' : 'Get AI Recommendations'}
        </Button>
      </div>

      {/* AI Recommendations */}
      {recommendations.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center space-x-2 mb-3">
            <Target className="h-5 w-5 text-green-600" />
            <h3 className="font-semibold">Recommended for You</h3>
          </div>
          
          {recommendations.map((bond, index) => (
            <Card key={bond.isin} className="hover:shadow-md transition-shadow border-l-4 border-l-green-500">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-sm">{bond.issuer}</h4>
                    <p className="text-xs text-gray-500">{bond.sector}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-green-600">
                      {calculateYTM(bond).toFixed(2)}%
                    </div>
                    <p className="text-xs text-gray-500">YTM</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-3">
                  <Badge className={getRatingColor(bond.creditRating)} variant="outline">
                    {bond.creditRating}
                  </Badge>
                  <div className="flex items-center space-x-1 text-xs text-gray-600">
                    <Clock className="h-3 w-3" />
                    <span>{new Date(bond.maturityDate).getFullYear()}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">₹{bond.currentPrice} per unit</span>
                  <Link href={`/bond/${bond.isin}`}>
                    <Button size="sm" variant="outline">
                      View & Trade
                    </Button>
                  </Link>
                </div>
                
                {index === 0 && (
                  <div className="mt-3 p-2 bg-green-50 rounded-lg">
                    <p className="text-xs text-green-700 font-medium">
                      🏆 Top AI Pick: Best match for your risk profile and goals
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {recommendations.length === 0 && !isLoading && (
        <Card>
          <CardContent className="p-6 text-center">
            <Brain className="h-12 w-12 mx-auto mb-3 text-gray-400" />
            <p className="text-gray-600">
              Adjust your preferences above to get AI-powered bond recommendations
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}