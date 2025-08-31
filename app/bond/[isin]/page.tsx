'use client';

import { useState, useEffect, use } from 'react';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { YieldChart } from '@/components/YieldChart';
import { TradingForm } from '@/components/TradingForm';
import { mockBonds } from '@/lib/mockData';
import { Bond } from '@/types/bond';
import { FaArrowLeft } from 'react-icons/fa';
import { FaCalendarAlt, FaShieldAlt, FaBuilding, FaChartLine } from 'react-icons/fa';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function BondDetails({ params }: { params: Promise<{ isin: string }> }) {
  const unwrappedParams = use(params); // Unwrap the params promise
  const { user } = useAuth();
  const [bond, setBond] = useState<Bond | null>(null);

  useEffect(() => {
    const foundBond = mockBonds.find(b => b.isin === unwrappedParams.isin);
    setBond(foundBond || null);
  }, [unwrappedParams.isin]);

  if (!bond) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="pt-24 pb-8 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-2xl font-bold text-gray-900">Bond not found</h1>
            <Link href="/marketplace">
              <Button className="mt-4">
                <FaArrowLeft className="h-4 w-4 mr-2" />
                Back to Marketplace
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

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

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-24 pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <Link href="/marketplace">
              <Button variant="ghost" className="mb-4">
                <FaArrowLeft className="h-4 w-4 mr-2" />
                Back to Marketplace
              </Button>
            </Link>
            
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{bond.issuer}</h1>
                <p className="text-lg text-gray-600">ISIN: {bond.isin}</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  ₹{bond.currentPrice}
                </div>
                <div className="text-sm text-gray-600">Current Price</div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Bond Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Yield Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FaChartLine className="h-5 w-5 mr-2" />
                    Yield to Maturity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <YieldChart bond={bond} />
                </CardContent>
              </Card>

              {/* Bond Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FaShieldAlt className="h-5 w-5 mr-2" />
                    Bond Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Coupon Rate</span>
                      <span className="font-semibold">{bond.couponRate}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Face Value</span>
                      <span className="font-semibold">₹{bond.faceValue}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Current YTM</span>
                      <span className="font-semibold text-green-600">{calculateYTM().toFixed(2)}%</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Maturity Date</span>
                      <span className="font-semibold">{new Date(bond.maturityDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 pt-4 border-t">
                    <div className="flex items-center space-x-2">
                      <FaBuilding className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-600">Sector</span>
                      <Badge variant="outline">{bond.sector}</Badge>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaShieldAlt className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-600">Rating</span>
                      <Badge className={getRatingColor(bond.creditRating)}>
                        {bond.creditRating}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Risk Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Risk Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-2">
                      <div className="h-2 w-2 bg-blue-500 rounded-full mt-2"></div>
                      <p className="text-sm text-gray-600">
                        Credit risk based on issuer&apos;s financial strength and rating
                      </p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="h-2 w-2 bg-blue-500 rounded-full mt-2"></div>
                      <p className="text-sm text-gray-600">
                        Interest rate risk may affect bond prices before maturity
                      </p>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="h-2 w-2 bg-blue-500 rounded-full mt-2"></div>
                      <p className="text-sm text-gray-600">
                        Liquidity risk in secondary market trading
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Trading Panel */}
            <div className="lg:col-span-1">
              {user ? (
                <TradingForm bond={bond} />
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle>Start Trading</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-gray-600 mb-4">
                      Login to start trading bonds with fractional investments
                    </p>
                    <Link href="/auth">
                      <Button className="w-full">Login / Sign Up</Button>
                    </Link>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}