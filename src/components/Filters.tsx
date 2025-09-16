'use client';

import React from 'react';
import { regions, sectors } from '@/data/mockData';

interface FiltersProps {
  selectedRegion: string;
  selectedSector: string;
  onRegionChange: (region: string) => void;
  onSectorChange: (sector: string) => void;
}

export default function Filters({
  selectedRegion,
  selectedSector,
  onRegionChange,
  onSectorChange
}: FiltersProps) {
  return (
    <div className="gov-card mb-6">
      <h3 className="gov-heading text-lg mb-4">Filters</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="region-select" className="block text-sm font-medium text-gov-black mb-2">
            Region
          </label>
          <select
            id="region-select"
            value={selectedRegion}
            onChange={(e) => onRegionChange(e.target.value)}
            className="w-full px-3 py-2 border border-gov-grey-3 rounded-md focus:outline-none focus:ring-2 focus:ring-gov-blue focus:border-transparent bg-white text-gov-black"
          >
            <option value="All">All Regions</option>
            {regions.map(region => (
              <option key={region} value={region}>{region}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sector-select" className="block text-sm font-medium text-gov-black mb-2">
            Sector
          </label>
          <select
            id="sector-select"
            value={selectedSector}
            onChange={(e) => onSectorChange(e.target.value)}
            className="w-full px-3 py-2 border border-gov-grey-3 rounded-md focus:outline-none focus:ring-2 focus:ring-gov-blue focus:border-transparent bg-white text-gov-black"
          >
            <option value="All">All Sectors</option>
            {sectors.map(sector => (
              <option key={sector} value={sector}>{sector}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}