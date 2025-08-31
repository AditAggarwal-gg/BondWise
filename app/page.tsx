'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, TrendingUp, Shield, Users, Zap } from 'lucide-react';
import Link from 'next/link';
import { Navigation } from '@/components/Navigation';
import { PlatformStats } from '@/components/PlatformStats';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Unlocking <span className="text-blue-600">Liquidity</span> in the
            <br />
            Indian <span className="text-green-600">Bond Market</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            BondWise democratizes bond investments by enabling fractional ownership, 
            real-time trading, and AI-powered recommendations for retail investors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/marketplace">
              <Button size="lg" className="group">
                Start Trading Bonds
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/discover">
              <Button variant="outline" size="lg">
                Discover AI Recommendations
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              The Bond Market Challenge
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Current barriers preventing retail investors from accessing the ₹50+ lakh crore Indian bond market
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "High Minimum Lots",
                description: "₹10 lakh minimum investment excludes retail investors",
                icon: "💰"
              },
              {
                title: "Limited Access",
                description: "Apps only show IPOs, no secondary market trading",
                icon: "🚫"
              },
              {
                title: "Low Awareness",
                description: "Investors prefer FDs despite lower returns",
                icon: "📉"
              },
              {
                title: "Poor Transparency",
                description: "Pricing discovery and bond information is opaque",
                icon: "🌫️"
              }
            ].map((problem, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="text-4xl mb-4">{problem.icon}</div>
                  <h3 className="font-semibold text-lg mb-2">{problem.title}</h3>
                  <p className="text-sm text-gray-600">{problem.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Features */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Solution
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              BondWise transforms bond investing with innovative technology and user-centric design
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Fractional Lots",
                description: "Start with just ₹5,000 through our fractional investment system",
                icon: TrendingUp,
                color: "text-blue-600"
              },
              {
                title: "Real-Time Trading",
                description: "Live bond prices and instant trading with WebSocket technology",
                icon: Zap,
                color: "text-green-600"
              },
              {
                title: "AI Recommendations",
                description: "Smart bond suggestions based on your risk profile and goals",
                icon: Shield,
                color: "text-purple-600"
              },
              {
                title: "Full Transparency",
                description: "Complete bond information, ratings, and yield calculations",
                icon: Users,
                color: "text-orange-600"
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-all hover:-translate-y-1">
                  <CardContent className="pt-6">
                    <Icon className={`h-12 w-12 mx-auto mb-4 ${feature.color}`} />
                    <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Platform Stats */}
      <PlatformStats />

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Bond Investments?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of smart investors already earning higher returns through BondWise
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth">
              <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                Get Started Today
              </Button>
            </Link>
            <Link href="/marketplace">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                Explore Marketplace
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}