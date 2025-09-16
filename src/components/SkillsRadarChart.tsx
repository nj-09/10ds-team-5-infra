'use client';

import React from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { SkillDemand } from '@/data/mockData';

interface SkillsRadarChartProps {
  data: SkillDemand[];
}

export default function SkillsRadarChart({ data }: SkillsRadarChartProps) {
  const radarData = data.slice(0, 6).map(skill => ({
    skill: skill.skill.split(' ').slice(0, 2).join(' '),
    current: skill.currentDemand / 1000,
    projected2030: skill.projectedDemand2030 / 1000,
    gap: skill.gap / 1000
  }));

  return (
    <div className="gov-card">
      <h3 className="gov-heading text-xl mb-4">Skills Demand Radar</h3>
      <div className="h-96">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData}>
            <PolarGrid gridType="polygon" className="stroke-gov-grey-3" />
            <PolarAngleAxis
              dataKey="skill"
              tick={{ fontSize: 12, fill: '#0b0c0c' }}
              className="text-gov-black"
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 40]}
              tick={{ fontSize: 10, fill: '#505a5f' }}
              tickCount={5}
            />
            <Radar
              name="Current Demand (000s)"
              dataKey="current"
              stroke="#1d70b8"
              fill="#1d70b8"
              fillOpacity={0.1}
              strokeWidth={2}
            />
            <Radar
              name="2030 Projection (000s)"
              dataKey="projected2030"
              stroke="#00703c"
              fill="#00703c"
              fillOpacity={0.1}
              strokeWidth={2}
            />
            <Radar
              name="Skills Gap (000s)"
              dataKey="gap"
              stroke="#d4351c"
              fill="#d4351c"
              fillOpacity={0.2}
              strokeWidth={2}
            />
            <Legend
              wrapperStyle={{ fontSize: '12px' }}
              iconType="line"
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 text-sm text-gov-grey-2">
        <p>Interactive radar showing current vs projected skills demand and identified gaps across key infrastructure roles.</p>
      </div>
    </div>
  );
}