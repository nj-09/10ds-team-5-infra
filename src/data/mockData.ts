export interface SkillDemand {
  skill: string;
  currentDemand: number;
  projectedDemand2025: number;
  projectedDemand2027: number;
  projectedDemand2030: number;
  sector: string;
  region: string;
  priority: 'High' | 'Medium' | 'Low';
  gap: number;
}

export interface InfraProject {
  id: string;
  name: string;
  sector: string;
  region: string;
  startDate: string;
  completionDate: string;
  budget: number;
  status: 'Planning' | 'Construction' | 'Operational';
  skillsRequired: string[];
}

export const skillDemandData: SkillDemand[] = [
  {
    skill: 'Digital Infrastructure Engineers',
    currentDemand: 15000,
    projectedDemand2025: 22000,
    projectedDemand2027: 28000,
    projectedDemand2030: 35000,
    sector: 'Transport',
    region: 'London & South East',
    priority: 'High',
    gap: 12000
  },
  {
    skill: 'Green Energy Technicians',
    currentDemand: 8500,
    projectedDemand2025: 18000,
    projectedDemand2027: 25000,
    projectedDemand2030: 32000,
    sector: 'Energy',
    region: 'Scotland',
    priority: 'High',
    gap: 15000
  },
  {
    skill: 'Project Management (Infrastructure)',
    currentDemand: 12000,
    projectedDemand2025: 16000,
    projectedDemand2027: 19000,
    projectedDemand2030: 22000,
    sector: 'Cross-sector',
    region: 'North West',
    priority: 'Medium',
    gap: 4500
  },
  {
    skill: 'Smart Grid Specialists',
    currentDemand: 3200,
    projectedDemand2025: 8500,
    projectedDemand2027: 12000,
    projectedDemand2030: 16000,
    sector: 'Energy',
    region: 'Midlands',
    priority: 'High',
    gap: 8900
  },
  {
    skill: 'Civil Engineers (Infrastructure)',
    currentDemand: 25000,
    projectedDemand2025: 28000,
    projectedDemand2027: 30000,
    projectedDemand2030: 32000,
    sector: 'Transport',
    region: 'National',
    priority: 'Medium',
    gap: 3500
  },
  {
    skill: 'Data Analytics (Infrastructure)',
    currentDemand: 4500,
    projectedDemand2025: 9000,
    projectedDemand2027: 13000,
    projectedDemand2030: 18000,
    sector: 'Cross-sector',
    region: 'London & South East',
    priority: 'High',
    gap: 7200
  }
];

export const infraProjectsData: InfraProject[] = [
  {
    id: 'HS2',
    name: 'High Speed 2 Railway',
    sector: 'Transport',
    region: 'National',
    startDate: '2020-01-01',
    completionDate: '2030-12-31',
    budget: 106000000000,
    status: 'Construction',
    skillsRequired: ['Digital Infrastructure Engineers', 'Civil Engineers (Infrastructure)', 'Project Management (Infrastructure)']
  },
  {
    id: 'OFFSHORE-WIND',
    name: 'North Sea Offshore Wind Program',
    sector: 'Energy',
    region: 'Scotland',
    startDate: '2023-06-01',
    completionDate: '2028-12-31',
    budget: 25000000000,
    status: 'Planning',
    skillsRequired: ['Green Energy Technicians', 'Smart Grid Specialists', 'Project Management (Infrastructure)']
  },
  {
    id: 'SMART-GRID',
    name: 'National Smart Grid Rollout',
    sector: 'Energy',
    region: 'National',
    startDate: '2025-01-01',
    completionDate: '2032-12-31',
    budget: 15000000000,
    status: 'Planning',
    skillsRequired: ['Smart Grid Specialists', 'Data Analytics (Infrastructure)', 'Digital Infrastructure Engineers']
  }
];

export const regions = [
  'London & South East',
  'North West',
  'Scotland',
  'Midlands',
  'North East',
  'Wales',
  'South West',
  'National'
];

export const sectors = [
  'Transport',
  'Energy',
  'Water',
  'Digital',
  'Housing',
  'Cross-sector'
];