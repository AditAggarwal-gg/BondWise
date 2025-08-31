'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Bond } from '@/types/bond';
import { ShoppingCart, TrendingDown, Calculator } from 'lucide-react';
import { toast } from 'sonner';

interface TradingFormProps {
  bond: Bond;
}

export function TradingForm({ bond }: TradingFormProps) {
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy');
  const [investmentAmount, setInvestmentAmount] = useState<number>(5000);
  const [orderMethod, setOrderMethod] = useState<'amount' | 'units'>('amount');

  const calculateUnits = () => {
    return investmentAmount / bond.currentPrice;
  };

  const calculateAmount = () => {
    return investmentAmount;
  };

  const calculateYield = () => {
    const yearsToMaturity = new Date(bond.maturityDate).getFullYear() - new Date().getFullYear();
    return ((bond.faceValue - bond.currentPrice) / bond.currentPrice) * (1 / yearsToMaturity) * 100 + bond.couponRate;
  };

  const handleTrade = () => {
    const units = calculateUnits();
    const totalAmount = calculateAmount();
    
    toast.success(
      `${orderType === 'buy' ? 'Purchase' : 'Sale'} order placed successfully! ${units.toFixed(4)} units for ₹${totalAmount}`
    );
  };

  const suggestedAmounts = [5000, 10000, 25000, 50000];

  return (
    <div className="space-y-4">
      <Card className="border-2 border-blue-100">
        <CardHeader>
          <CardTitle className="flex items-center text-lg">
            <ShoppingCart className="h-5 w-5 mr-2" />
            Trade Bond
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={orderType} onValueChange={(value: any) => setOrderType(value)}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="buy" className="text-green-600">Buy</TabsTrigger>
              <TabsTrigger value="sell" className="text-red-600">Sell</TabsTrigger>
            </TabsList>
            
            <TabsContent value="buy" className="space-y-4 mt-4">
              <div className="space-y-3">
                <div>
                  <Label className="text-sm font-medium">Investment Amount (₹)</Label>
                  <Input
                    type="number"
                    min="5000"
                    step="1000"
                    value={investmentAmount}
                    onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                    className="mt-1"
                  />
                </div>
                
                {/* Quick Amount Buttons */}
                <div>
                  <Label className="text-xs text-gray-600 mb-2 block">Quick Select</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {suggestedAmounts.map((amount) => (
                      <Button
                        key={amount}
                        variant="outline"
                        size="sm"
                        onClick={() => setInvestmentAmount(amount)}
                        className={investmentAmount === amount ? 'border-blue-500 bg-blue-50' : ''}
                      >
                        ₹{amount.toLocaleString()}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="sell" className="space-y-4 mt-4">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <TrendingDown className="h-8 w-8 mx-auto mb-2 text-gray-500" />
                <p className="text-sm text-gray-600">
                  You don't own any units of this bond yet.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Order Summary */}
      {orderType === 'buy' && (
        <Card className="bg-gradient-to-r from-blue-50 to-green-50">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Calculator className="h-5 w-5 mr-2" />
              Order Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Investment Amount</span>
              <span className="font-medium">₹{investmentAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Bond Units</span>
              <span className="font-medium">{calculateUnits().toFixed(4)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Expected Annual Yield</span>
              <Badge className="bg-green-100 text-green-800">
                {calculateYield().toFixed(2)}%
              </Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Projected Annual Return</span>
              <span className="font-medium text-green-600">
                ₹{((investmentAmount * calculateYield()) / 100).toLocaleString()}
              </span>
            </div>
            <hr className="my-3" />
            <Button 
              onClick={handleTrade} 
              className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
              disabled={investmentAmount < 5000}
            >
              {investmentAmount < 5000 ? 'Minimum ₹5,000 required' : `Place ${orderType} Order`}
            </Button>
            
            {investmentAmount < 5000 && (
              <p className="text-xs text-orange-600 text-center">
                Fractional investing starts from ₹5,000
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}