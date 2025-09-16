'use client';

import React, { useState } from 'react';
import { SkillDemand } from '@/data/mockData';
import { formatNumber, getPriorityColor } from '@/lib/utils';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface SkillsTableProps {
  data: SkillDemand[];
  selectedRegion?: string;
  selectedSector?: string;
}

type SortField = 'skill' | 'currentDemand' | 'projectedDemand2030' | 'gap' | 'priority';
type SortDirection = 'asc' | 'desc';

export default function SkillsTable({ data, selectedRegion, selectedSector }: SkillsTableProps) {
  const [sortField, setSortField] = useState<SortField>('gap');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  // Data is already filtered in the parent component
  const sortedData = [...data].sort((a, b) => {
    let aValue: any = a[sortField];
    let bValue: any = b[sortField];

    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }

    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ?
      <ChevronUp className="w-4 h-4" /> :
      <ChevronDown className="w-4 h-4" />;
  };

  return (
    <div className="gov-card">
      <h3 className="gov-heading text-xl mb-4">Skills Demand Breakdown</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gov-grey-3">
              <th
                className="text-left py-3 px-2 font-semibold text-gov-black cursor-pointer hover:bg-gov-grey-1"
                onClick={() => handleSort('skill')}
              >
                <div className="flex items-center gap-1">
                  Skill Area
                  <SortIcon field="skill" />
                </div>
              </th>
              <th
                className="text-right py-3 px-2 font-semibold text-gov-black cursor-pointer hover:bg-gov-grey-1"
                onClick={() => handleSort('currentDemand')}
              >
                <div className="flex items-center justify-end gap-1">
                  Current
                  <SortIcon field="currentDemand" />
                </div>
              </th>
              <th
                className="text-right py-3 px-2 font-semibold text-gov-black cursor-pointer hover:bg-gov-grey-1"
                onClick={() => handleSort('projectedDemand2030')}
              >
                <div className="flex items-center justify-end gap-1">
                  2030 Proj.
                  <SortIcon field="projectedDemand2030" />
                </div>
              </th>
              <th
                className="text-right py-3 px-2 font-semibold text-gov-black cursor-pointer hover:bg-gov-grey-1"
                onClick={() => handleSort('gap')}
              >
                <div className="flex items-center justify-end gap-1">
                  Gap
                  <SortIcon field="gap" />
                </div>
              </th>
              <th className="text-left py-3 px-2 font-semibold text-gov-black">Sector</th>
              <th className="text-left py-3 px-2 font-semibold text-gov-black">Region</th>
              <th
                className="text-center py-3 px-2 font-semibold text-gov-black cursor-pointer hover:bg-gov-grey-1"
                onClick={() => handleSort('priority')}
              >
                <div className="flex items-center justify-center gap-1">
                  Priority
                  <SortIcon field="priority" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedData.map((skill, index) => (
              <tr key={skill.skill} className="border-b border-gov-grey-3 hover:bg-gov-grey-1">
                <td className="py-3 px-2 font-medium text-gov-black">{skill.skill}</td>
                <td className="py-3 px-2 text-right text-gov-grey-2">{formatNumber(skill.currentDemand)}</td>
                <td className="py-3 px-2 text-right text-gov-green font-medium">{formatNumber(skill.projectedDemand2030)}</td>
                <td className="py-3 px-2 text-right text-gov-red font-medium">{formatNumber(skill.gap)}</td>
                <td className="py-3 px-2 text-gov-grey-2">{skill.sector}</td>
                <td className="py-3 px-2 text-gov-grey-2">{skill.region}</td>
                <td className="py-3 px-2 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(skill.priority)}`}>
                    {skill.priority}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {sortedData.length === 0 && (
        <div className="text-center py-8 text-gov-grey-2">
          No skills data available for the selected filters.
        </div>
      )}
    </div>
  );
}