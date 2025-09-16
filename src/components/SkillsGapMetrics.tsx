'use client';

import React from 'react';
import { SkillDemand } from '@/data/mockData';
import { formatNumber, getPriorityColor, calculateGrowthRate } from '@/lib/utils';
import { TrendingUp, AlertTriangle, Users, Target } from 'lucide-react';

interface SkillsGapMetricsProps {
  data: SkillDemand[];
  selectedRegion?: string;
  selectedSector?: string;
}

export default function SkillsGapMetrics({ data, selectedRegion, selectedSector }: SkillsGapMetricsProps) {
  // Data is already filtered in the parent component
  const totalCurrentDemand = data.reduce((sum, skill) => sum + skill.currentDemand, 0);
  const totalProjectedDemand = data.reduce((sum, skill) => sum + skill.projectedDemand2030, 0);
  const totalGap = data.reduce((sum, skill) => sum + skill.gap, 0);
  const highPrioritySkills = data.filter(skill => skill.priority === 'High').length;

  const growthRate = calculateGrowthRate(totalCurrentDemand, totalProjectedDemand);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div className="gov-card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gov-grey-2 font-medium">Current Demand</p>
            <p className="text-2xl font-bold text-gov-blue-dark">{formatNumber(totalCurrentDemand)}</p>
          </div>
          <div className="p-3 bg-gov-blue bg-opacity-10 rounded-full">
            <Users className="w-6 h-6 text-gov-blue" />
          </div>
        </div>
        <div className="mt-2 text-xs text-gov-grey-2">
          Across {data.length} skill categories
        </div>
      </div>

      <div className="gov-card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gov-grey-2 font-medium">2030 Projection</p>
            <p className="text-2xl font-bold text-gov-green">{formatNumber(totalProjectedDemand)}</p>
          </div>
          <div className="p-3 bg-gov-green bg-opacity-10 rounded-full">
            <TrendingUp className="w-6 h-6 text-gov-green" />
          </div>
        </div>
        <div className="mt-2 text-xs text-gov-grey-2">
          +{growthRate.toFixed(1)}% growth expected
        </div>
      </div>

      <div className="gov-card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gov-grey-2 font-medium">Skills Gap</p>
            <p className="text-2xl font-bold text-gov-red">{formatNumber(totalGap)}</p>
          </div>
          <div className="p-3 bg-gov-red bg-opacity-10 rounded-full">
            <AlertTriangle className="w-6 h-6 text-gov-red" />
          </div>
        </div>
        <div className="mt-2 text-xs text-gov-grey-2">
          Immediate training needed
        </div>
      </div>

      <div className="gov-card">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gov-grey-2 font-medium">High Priority</p>
            <p className="text-2xl font-bold text-gov-yellow">{highPrioritySkills}</p>
          </div>
          <div className="p-3 bg-gov-yellow bg-opacity-10 rounded-full">
            <Target className="w-6 h-6 text-gov-yellow" />
          </div>
        </div>
        <div className="mt-2 text-xs text-gov-grey-2">
          Critical skill areas
        </div>
      </div>
    </div>
  );
}