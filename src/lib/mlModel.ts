// Simplified ML model simulation for skills forecasting
// In a real implementation, this would connect to actual ML models

export interface ModelPrediction {
  skill: string;
  confidence: number;
  predictedDemand2025: number;
  predictedDemand2026: number;
  predictedDemand2028: number;
  predictedDemand2030: number;
  riskFactors: string[];
  opportunities: string[];
}

export interface EconomicIndicators {
  gdpGrowth: number;
  infrastructureSpending: number;
  technologicalAdoption: number;
  workforceParticipation: number;
}

export class SkillsMLModel {
  private modelWeights = {
    economicGrowth: 0.3,
    infrastructureInvestment: 0.25,
    technologicalChange: 0.2,
    demographicShift: 0.15,
    policyImpact: 0.1
  };

  private seasonalityFactors = {
    Q1: 0.95,
    Q2: 1.05,
    Q3: 1.02,
    Q4: 0.98
  };

  predictSkillDemand(
    currentDemand: number,
    skillType: string,
    region: string,
    economicIndicators: EconomicIndicators
  ): ModelPrediction {
    // Simulate ML prediction logic
    const baseGrowthRate = this.calculateBaseGrowth(skillType, region);
    const economicMultiplier = this.calculateEconomicMultiplier(economicIndicators);
    const technologyFactor = this.getTechnologyFactor(skillType);

    const confidenceScore = Math.min(0.95, 0.7 + Math.random() * 0.2);

    // Project future demand with compound growth (starting from current year 2025)
    const predictions = {
      2025: Math.round(currentDemand * (1 + baseGrowthRate * 0.3) * economicMultiplier),
      2026: Math.round(currentDemand * Math.pow(1 + baseGrowthRate, 1.5) * economicMultiplier),
      2028: Math.round(currentDemand * Math.pow(1 + baseGrowthRate, 3.5) * economicMultiplier * technologyFactor),
      2030: Math.round(currentDemand * Math.pow(1 + baseGrowthRate, 5.5) * economicMultiplier * technologyFactor)
    };

    return {
      skill: skillType,
      confidence: confidenceScore,
      predictedDemand2025: predictions[2025],
      predictedDemand2026: predictions[2026],
      predictedDemand2028: predictions[2028],
      predictedDemand2030: predictions[2030],
      riskFactors: this.identifyRiskFactors(skillType, region),
      opportunities: this.identifyOpportunities(skillType, region)
    };
  }

  private calculateBaseGrowth(skillType: string, region: string): number {
    // Different skills have different growth patterns
    const skillGrowthRates = {
      'Digital Infrastructure': 0.15,
      'Green Energy': 0.22,
      'Smart Grid': 0.18,
      'Data Analytics': 0.20,
      'Civil Engineers': 0.05,
      'Project Management': 0.08
    };

    const regionalMultipliers = {
      'London & South East': 1.2,
      'Scotland': 1.15,
      'North West': 1.0,
      'Midlands': 1.05,
      'National': 1.1
    };

    const baseRate = Object.entries(skillGrowthRates).find(([key]) =>
      skillType.includes(key)
    )?.[1] || 0.07;

    const regionMultiplier = regionalMultipliers[region as keyof typeof regionalMultipliers] || 1.0;

    return baseRate * regionMultiplier;
  }

  private calculateEconomicMultiplier(indicators: EconomicIndicators): number {
    return (
      indicators.gdpGrowth * this.modelWeights.economicGrowth +
      indicators.infrastructureSpending * this.modelWeights.infrastructureInvestment +
      indicators.technologicalAdoption * this.modelWeights.technologicalChange +
      indicators.workforceParticipation * this.modelWeights.demographicShift +
      1.0 * this.modelWeights.policyImpact
    );
  }

  private getTechnologyFactor(skillType: string): number {
    // AI and digital skills have higher technology adoption multipliers
    if (skillType.includes('Digital') || skillType.includes('Data') || skillType.includes('Smart')) {
      return 1.3;
    } else if (skillType.includes('Green') || skillType.includes('Energy')) {
      return 1.25;
    }
    return 1.1;
  }

  private identifyRiskFactors(skillType: string, region: string): string[] {
    const risks = [];

    if (skillType.includes('Digital')) {
      risks.push('Rapid technology obsolescence', 'Skills mismatch with evolving tech');
    }

    if (skillType.includes('Green')) {
      risks.push('Policy dependency', 'Supply chain disruptions');
    }

    if (region === 'Scotland' && skillType.includes('Energy')) {
      risks.push('Weather dependency for renewable projects');
    }

    if (skillType.includes('Civil Engineers')) {
      risks.push('Aging workforce', 'Competition from private sector');
    }

    return risks;
  }

  private identifyOpportunities(skillType: string, region: string): string[] {
    const opportunities = [];

    if (skillType.includes('Digital')) {
      opportunities.push('AI integration opportunities', 'Cross-sector skill transfer');
    }

    if (skillType.includes('Green')) {
      opportunities.push('Net zero targets driving demand', 'International expertise export');
    }

    if (region === 'London & South East') {
      opportunities.push('High investment concentration', 'Skills hub development');
    }

    if (skillType.includes('Project Management')) {
      opportunities.push('Cross-sector demand', 'Digital transformation projects');
    }

    return opportunities;
  }

  generateScenarios(skillType: string, baselineDemand: number): {
    optimistic: number;
    realistic: number;
    pessimistic: number;
  } {
    // Monte Carlo-style scenario generation
    const variance = 0.15; // 15% variance

    return {
      optimistic: Math.round(baselineDemand * (1 + variance)),
      realistic: baselineDemand,
      pessimistic: Math.round(baselineDemand * (1 - variance))
    };
  }

  calculateROI(trainingCost: number, skillGap: number, avgSalary: number): {
    roi: number;
    paybackPeriod: number;
    economicImpact: number;
  } {
    const productivityGain = skillGap * avgSalary * 0.1; // 10% productivity gain
    const roi = (productivityGain - trainingCost) / trainingCost;
    const paybackPeriod = trainingCost / (productivityGain / 12); // months
    const economicImpact = skillGap * avgSalary * 1.3; // Total economic multiplier

    return {
      roi: Math.round(roi * 100) / 100,
      paybackPeriod: Math.round(paybackPeriod * 10) / 10,
      economicImpact: Math.round(economicImpact)
    };
  }
}

// Mock economic indicators for demo
export const mockEconomicIndicators: EconomicIndicators = {
  gdpGrowth: 1.02,
  infrastructureSpending: 1.15,
  technologicalAdoption: 1.25,
  workforceParticipation: 0.98
};