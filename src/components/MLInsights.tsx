'use client';

import React from 'react';
import { SkillDemand } from '@/data/mockData';
import { Brain, TrendingUp, AlertCircle, Lightbulb } from 'lucide-react';

interface MLInsightsProps {
  data: SkillDemand[];
}

export default function MLInsights({ data }: MLInsightsProps) {
  // Simulate ML predictions and insights
  const getMLInsights = () => {
    const highGapSkills = data.filter(skill => skill.gap > 8000);
    const fastGrowingSkills = data.filter(skill =>
      ((skill.projectedDemand2030 - skill.currentDemand) / skill.currentDemand) > 1
    );

    const emergingSkill = data.find(skill => skill.skill.includes('Smart Grid'));
    const criticalRegion = 'Scotland'; // Based on energy transition

    return {
      highGapSkills: highGapSkills.slice(0, 3),
      fastGrowingSkills: fastGrowingSkills.slice(0, 2),
      emergingSkill,
      criticalRegion,
      recommendations: [
        'Prioritize Digital Infrastructure Engineer training programs in London & South East',
        'Establish Green Energy Technician apprenticeships in Scotland',
        'Create cross-sector mobility pathways for existing civil engineers',
        'Develop AI-assisted project management certification programs'
      ]
    };
  };

  const insights = getMLInsights();

  return (
    <div className="space-y-6">
      <div className="gov-card">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gov-blue bg-opacity-10 rounded-full">
            <Brain className="w-5 h-5 text-gov-blue" />
          </div>
          <h3 className="gov-heading text-xl">AI-Powered Insights</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle className="w-4 h-4 text-red-600" />
              <h4 className="font-semibold text-red-800">Critical Skills Gaps</h4>
            </div>
            <ul className="text-sm text-red-700 space-y-1">
              {insights.highGapSkills.map(skill => (
                <li key={skill.skill}>• {skill.skill} ({(skill.gap / 1000).toFixed(0)}k gap)</li>
              ))}
            </ul>
          </div>

          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <h4 className="font-semibold text-green-800">High Growth Areas</h4>
            </div>
            <ul className="text-sm text-green-700 space-y-1">
              {insights.fastGrowingSkills.map(skill => (
                <li key={skill.skill}>
                  • {skill.skill} (+{(((skill.projectedDemand2030 - skill.currentDemand) / skill.currentDemand) * 100).toFixed(0)}%)
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="gov-card">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gov-yellow bg-opacity-10 rounded-full">
            <Lightbulb className="w-5 h-5 text-gov-yellow" />
          </div>
          <h3 className="gov-heading text-xl">AI Recommendations</h3>
        </div>

        <div className="space-y-3">
          {insights.recommendations.map((rec, index) => (
            <div key={index} className="flex items-start gap-3 p-3 bg-gov-grey-1 rounded-lg">
              <div className="w-6 h-6 bg-gov-blue text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">
                {index + 1}
              </div>
              <p className="text-sm text-gov-black">{rec}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="gov-card bg-gradient-to-r from-gov-blue-dark to-gov-blue text-white">
        <h4 className="font-bold text-lg mb-2">Predictive Model Alert</h4>
        <p className="text-sm opacity-90 mb-3">
          Based on current pipeline data and economic forecasts, the model predicts a{' '}
          <span className="font-bold">65% increase</span> in demand for digital infrastructure skills by 2027.
        </p>
        <div className="text-xs opacity-75">
          Model confidence: 87% | Last updated: Today | Data sources: ONS, Infrastructure Pipeline
        </div>
      </div>
    </div>
  );
}