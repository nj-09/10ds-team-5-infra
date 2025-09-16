'use client';

import React, { useState } from 'react';
import { skillDemandData, infraProjectsData } from '@/data/mockData';
import { SkillsMLModel, mockEconomicIndicators } from '@/lib/mlModel';
import SkillsGapMetrics from '@/components/SkillsGapMetrics';
import SkillsRadarChart from '@/components/SkillsRadarChart';
import ProjectTimeline from '@/components/ProjectTimeline';
import SkillsTable from '@/components/SkillsTable';
import Filters from '@/components/Filters';
import MLInsights from '@/components/MLInsights';
import { Activity, Target, TrendingUp, Users } from 'lucide-react';

export default function HomePage() {
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedSector, setSelectedSector] = useState('All');
  const [activeTab, setActiveTab] = useState('overview');

  const mlModel = new SkillsMLModel();

  // Filter data based on selections
  const filteredSkillsData = skillDemandData.filter(skill => {
    const regionMatch = selectedRegion === 'All' || skill.region === selectedRegion || skill.region === 'National';
    const sectorMatch = selectedSector === 'All' || skill.sector === selectedSector || skill.sector === 'Cross-sector';
    return regionMatch && sectorMatch;
  });

  // Enhanced data with ML predictions
  const enhancedSkillsData = filteredSkillsData.map(skill => {
    const prediction = mlModel.predictSkillDemand(
      skill.currentDemand,
      skill.skill,
      skill.region,
      mockEconomicIndicators
    );
    return {
      ...skill,
      prediction
    };
  });

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Activity },
    { id: 'radar', label: 'Skills Radar', icon: Target },
    { id: 'projects', label: 'Projects', icon: TrendingUp },
    { id: 'insights', label: 'AI Insights', icon: Users }
  ];

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="gov-card bg-gradient-to-r from-gov-blue-dark to-gov-blue text-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl font-bold mb-4">Infrastructure Skills Radar</h1>
            <p className="text-lg opacity-90 mb-6">
              AI-powered forecasting and analysis of UK infrastructure workforce needs,
              supporting the £725 billion 10-Year Infrastructure Strategy.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-white bg-opacity-10 rounded-lg p-3">
                <p className="text-2xl font-bold">£725bn</p>
                <p className="text-sm opacity-80">Infrastructure Investment</p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-3">
                <p className="text-2xl font-bold">87%</p>
                <p className="text-sm opacity-80">AI Model Confidence</p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-lg p-3">
                <p className="text-2xl font-bold">2030</p>
                <p className="text-sm opacity-80">Forecast Horizon</p>
              </div>
            </div>
          </div>
          <div className="text-center lg:text-right">
            <div className="inline-block p-8 bg-white bg-opacity-10 rounded-full">
              <Activity className="w-16 h-16" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <Filters
        selectedRegion={selectedRegion}
        selectedSector={selectedSector}
        onRegionChange={setSelectedRegion}
        onSectorChange={setSelectedSector}
      />

      {/* Metrics */}
      <SkillsGapMetrics
        data={filteredSkillsData}
        selectedRegion={selectedRegion}
        selectedSector={selectedSector}
      />

      {/* Tab Navigation */}
      <div className="gov-card">
        <div className="border-b border-gov-grey-3">
          <nav className="flex space-x-8">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-gov-blue text-gov-blue'
                      : 'border-transparent text-gov-grey-2 hover:text-gov-black hover:border-gov-grey-3'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <SkillsTable
                data={filteredSkillsData}
                selectedRegion={selectedRegion}
                selectedSector={selectedSector}
              />
            </div>
          )}

          {activeTab === 'radar' && (
            <SkillsRadarChart
              data={filteredSkillsData}
            />
          )}

          {activeTab === 'projects' && (
            <ProjectTimeline projects={infraProjectsData} />
          )}

          {activeTab === 'insights' && (
            <MLInsights data={filteredSkillsData} />
          )}
        </div>
      </div>

      {/* Call to Action */}
      <div className="gov-card bg-gov-yellow text-gov-black">
        <div className="text-center">
          <h3 className="font-bold text-xl mb-2">Ready to Transform Workforce Planning?</h3>
          <p className="mb-4">
            Get detailed regional analysis, custom forecasting models, and actionable insights
            for your infrastructure projects.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="gov-button bg-gov-black text-white hover:bg-opacity-80">
              Download Full Report
            </button>
            <button className="gov-button-secondary">
              Schedule Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}