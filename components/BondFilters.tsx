'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { BondFilters as BondFiltersType } from '@/types/bond';
import { Filter } from 'lucide-react';

interface BondFiltersProps {
  filters: BondFiltersType;
  setFilters: (filters: BondFiltersType) => void;
}

export function BondFilters({ filters, setFilters }: BondFiltersProps) {
  const sectors = ['Banking', 'Energy', 'Technology', 'Steel', 'Financial Services'];
  const ratings = ['AAA', 'AA+', 'AA', 'AA-', 'A+'];

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="flex items-center text-lg">
          <Filter className="h-5 w-5 mr-2" />
          Filters
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Sector Filter */}
        <div>
          <Label className="text-sm font-medium mb-2 block">Sector</Label>
          <Select 
            value={filters.sector} 
            onValueChange={(value) => setFilters({ ...filters, sector: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="All Sectors" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sectors</SelectItem>
              {sectors.map((sector) => (
                <SelectItem key={sector} value={sector}>{sector}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Rating Filter */}
        <div>
          <Label className="text-sm font-medium mb-2 block">Credit Rating</Label>
          <Select 
            value={filters.rating} 
            onValueChange={(value) => setFilters({ ...filters, rating: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="All Ratings" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Ratings</SelectItem>
              {ratings.map((rating) => (
                <SelectItem key={rating} value={rating}>{rating}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Yield Range */}
        <div>
          <Label className="text-sm font-medium mb-3 block">
            Yield Range: {filters.minYield}% - {filters.maxYield}%
          </Label>
          <div className="space-y-3">
            <div>
              <Label className="text-xs text-gray-600">Minimum Yield</Label>
              <Slider
                value={[filters.minYield]}
                onValueChange={(value) => setFilters({ ...filters, minYield: value[0] })}
                max={15}
                min={0}
                step={0.1}
                className="mt-1"
              />
            </div>
            <div>
              <Label className="text-xs text-gray-600">Maximum Yield</Label>
              <Slider
                value={[filters.maxYield]}
                onValueChange={(value) => setFilters({ ...filters, maxYield: value[0] })}
                max={15}
                min={0}
                step={0.1}
                className="mt-1"
              />
            </div>
          </div>
        </div>

        {/* Quick Filters */}
        <div>
          <Label className="text-sm font-medium mb-2 block">Quick Filters</Label>
          <div className="space-y-2">
            <button
              onClick={() => setFilters({ sector: 'Banking', rating: 'AAA', minYield: 0, maxYield: 15 })}
              className="w-full text-left text-sm p-2 hover:bg-blue-50 rounded-lg transition-colors"
            >
              Safe Banking Bonds
            </button>
            <button
              onClick={() => setFilters({ sector: 'all', rating: 'all', minYield: 8, maxYield: 15 })}
              className="w-full text-left text-sm p-2 hover:bg-green-50 rounded-lg transition-colors"
            >
              High Yield Bonds
            </button>
            <button
              onClick={() => setFilters({ sector: 'all', rating: 'all', minYield: 0, maxYield: 15 })}
              className="w-full text-left text-sm p-2 hover:bg-gray-50 rounded-lg transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}