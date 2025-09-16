'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { InfraProject } from '@/data/mockData';
import { formatCurrency } from '@/lib/utils';

interface ProjectTimelineProps {
  projects: InfraProject[];
}

export default function ProjectTimeline({ projects }: ProjectTimelineProps) {
  const timelineData = projects.map(project => ({
    name: project.name.length > 20 ? project.name.substring(0, 20) + '...' : project.name,
    budget: project.budget / 1000000000, // Convert to billions
    sector: project.sector,
    status: project.status,
    completion: project.completionDate,
    fullName: project.name
  }));

  const getSectorColor = (sector: string) => {
    const colors = {
      'Transport': '#1d70b8',
      'Energy': '#00703c',
      'Water': '#5694ca',
      'Digital': '#ffdd00',
      'Housing': '#d4351c'
    };
    return colors[sector as keyof typeof colors] || '#505a5f';
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gov-grey-3 rounded shadow-lg">
          <p className="font-semibold text-gov-black">{data.fullName}</p>
          <p className="text-gov-grey-2">Budget: {formatCurrency(data.budget * 1000000000)}</p>
          <p className="text-gov-grey-2">Sector: {data.sector}</p>
          <p className="text-gov-grey-2">Status: {data.status}</p>
          <p className="text-gov-grey-2">Completion: {new Date(data.completion).getFullYear()}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="gov-card">
      <h3 className="gov-heading text-xl mb-4">Major Infrastructure Projects Pipeline</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={timelineData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-gov-grey-3" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 12, fill: '#0b0c0c' }}
              angle={-45}
              textAnchor="end"
              height={100}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#505a5f' }}
              label={{ value: 'Budget (£ Billions)', angle: -90, position: 'insideLeft', style: { fill: '#505a5f' } }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="budget" radius={[4, 4, 0, 0]}>
              {timelineData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getSectorColor(entry.sector)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 text-sm text-gov-grey-2">
        <p>Major infrastructure projects showing budget allocation by sector. Click bars for detailed project information.</p>
      </div>
    </div>
  );
}