'use client';

import React, { useState } from 'react';
import { SkillDemand } from '@/data/mockData';
import { formatNumber } from '@/lib/utils';

interface AccessibleChartProps {
  data: SkillDemand[];
  title: string;
  description: string;
}

export default function AccessibleChart({ data, title, description }: AccessibleChartProps) {
  const [showDataTable, setShowDataTable] = useState(false);

  return (
    <div className="gov-card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="gov-heading text-xl">{title}</h3>
          <p className="text-sm text-gov-grey-2 mt-1">{description}</p>
        </div>
        <button
          onClick={() => setShowDataTable(!showDataTable)}
          className="gov-button-secondary text-sm"
          aria-expanded={showDataTable}
          aria-controls="data-table"
        >
          {showDataTable ? 'Hide' : 'Show'} Data Table
        </button>
      </div>

      {showDataTable && (
        <div id="data-table" className="mb-6">
          <table
            className="w-full text-sm border border-gov-grey-3"
            role="table"
            aria-label={`Data table for ${title}`}
          >
            <caption className="sr-only">
              {description}. This table contains {data.length} rows of data.
            </caption>
            <thead>
              <tr className="bg-gov-grey-1">
                <th scope="col" className="border border-gov-grey-3 px-3 py-2 text-left">
                  Skill Area
                </th>
                <th scope="col" className="border border-gov-grey-3 px-3 py-2 text-right">
                  Current Demand
                </th>
                <th scope="col" className="border border-gov-grey-3 px-3 py-2 text-right">
                  2030 Projection
                </th>
                <th scope="col" className="border border-gov-grey-3 px-3 py-2 text-right">
                  Skills Gap
                </th>
                <th scope="col" className="border border-gov-grey-3 px-3 py-2 text-left">
                  Priority
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((skill, index) => (
                <tr key={skill.skill} className={index % 2 === 0 ? 'bg-white' : 'bg-gov-grey-1'}>
                  <td className="border border-gov-grey-3 px-3 py-2 font-medium">
                    {skill.skill}
                  </td>
                  <td className="border border-gov-grey-3 px-3 py-2 text-right">
                    {formatNumber(skill.currentDemand)}
                  </td>
                  <td className="border border-gov-grey-3 px-3 py-2 text-right">
                    {formatNumber(skill.projectedDemand2030)}
                  </td>
                  <td className="border border-gov-grey-3 px-3 py-2 text-right">
                    {formatNumber(skill.gap)}
                  </td>
                  <td className="border border-gov-grey-3 px-3 py-2">
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        skill.priority === 'High' ? 'bg-red-100 text-red-800' :
                        skill.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'
                      }`}
                      role="status"
                      aria-label={`Priority level: ${skill.priority}`}
                    >
                      {skill.priority}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Skip link for screen readers */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-gov-yellow text-gov-black px-4 py-2 rounded z-50"
      >
        Skip to main content
      </a>
    </div>
  );
}