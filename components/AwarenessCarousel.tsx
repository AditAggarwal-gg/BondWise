'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lightbulb, TrendingUp } from 'lucide-react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { awarenessFactoids } from '@/lib/mockData';
import Link from 'next/link';

export function AwarenessCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % awarenessFactoids.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % awarenessFactoids.length);
    setIsAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + awarenessFactoids.length) % awarenessFactoids.length);
    setIsAutoPlay(false);
  };

  const currentFactoid = awarenessFactoids[currentIndex];

  return (
    <div className="space-y-4">
      <Card className="bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200">
        <CardContent className="p-6">
          <div className="flex items-start space-x-3 mb-4">
            <div className="p-2 bg-orange-100 rounded-full">
              <Lightbulb className="h-5 w-5 text-orange-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg text-gray-900 mb-2">
                {currentFactoid.title}
              </h3>
              <p className="text-gray-700 leading-relaxed mb-3">
                {currentFactoid.content}
              </p>
              <div className="p-3 bg-white rounded-lg border border-orange-200">
                <div className="flex items-center space-x-2 mb-1">
                  <TrendingUp className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-green-600">Impact:</span>
                </div>
                <p className="text-sm text-gray-700">{currentFactoid.impact}</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={prevSlide}
                className="h-8 w-8 p-0"
              >
                <FaChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={nextSlide}
                className="h-8 w-8 p-0"
              >
                <FaChevronRight className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex items-center space-x-1">
              {awarenessFactoids.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 w-2 rounded-full transition-colors ${
                    index === currentIndex ? 'bg-orange-500' : 'bg-orange-200'
                  }`}
                />
              ))}
            </div>
            
            <div className="text-xs text-gray-500">
              {currentIndex + 1} / {awarenessFactoids.length}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Educational Call-to-Action */}
      <Card className="border-dashed">
        <CardContent className="p-4 text-center">
          <h4 className="font-semibold text-sm text-gray-700 mb-2">
            💡 Did you know?
          </h4>
          <p className="text-xs text-gray-600 mb-3">
            Bonds have historically outperformed FDs by 150-300 basis points while maintaining similar safety levels.
          </p>
          <Link href="/marketplace">
            <Button size="sm" variant="outline" className="text-xs">
              Explore Bond Options
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}