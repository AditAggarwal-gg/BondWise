'use client';

import { useState, useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AIRecommendations } from '@/components/AIRecommendations';
import { AwarenessCarousel } from '@/components/AwarenessCarousel';
import { Brain, Lightbulb, Target, Sparkles, TrendingUp } from 'lucide-react';

export default function Discover() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="pt-24 pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              AI-Powered Bond Discovery
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Let our intelligent algorithms help you discover the best bond investments 
              tailored to your risk profile and financial goals
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* AI Recommendations */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="h-6 w-6 mr-2 text-purple-600" />
                  Personalized Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <AIRecommendations />
              </CardContent>
            </Card>

            {/* Investment Awareness */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Lightbulb className="h-6 w-6 mr-2 text-orange-600" />
                  Investment Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <AwarenessCarousel />
              </CardContent>
            </Card>
          </div>

          {/* Investment Preferences */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Target className="h-6 w-6 mr-2 text-green-600" />
                Your Investment Profile
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <Sparkles className="h-8 w-8 mx-auto mb-3 text-blue-600" />
                  <h3 className="font-semibold mb-2">Conservative</h3>
                  <p className="text-sm text-gray-600">AAA-rated bonds, lower yield, minimal risk</p>
                  <Badge variant="outline" className="mt-2">Your Current Profile</Badge>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg opacity-60">
                  <Target className="h-8 w-8 mx-auto mb-3 text-gray-600" />
                  <h3 className="font-semibold mb-2">Balanced</h3>
                  <p className="text-sm text-gray-600">Mix of AA and AAA bonds, moderate yield</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg opacity-60">
                  <TrendingUp className="h-8 w-8 mx-auto mb-3 text-gray-600" />
                  <h3 className="font-semibold mb-2">Aggressive</h3>
                  <p className="text-sm text-gray-600">Higher yield bonds, increased risk</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Market Insights */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 mb-2">8.2%</div>
                  <p className="text-sm text-gray-600">Average corporate bond yield</p>
                  <p className="text-xs text-gray-500 mt-1">vs 6.5% FD rates</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-2">₹5,000</div>
                  <p className="text-sm text-gray-600">Minimum investment</p>
                  <p className="text-xs text-gray-500 mt-1">with fractional lots</p>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600 mb-2">150+</div>
                  <p className="text-sm text-gray-600">Active bonds</p>
                  <p className="text-xs text-gray-500 mt-1">across sectors</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}