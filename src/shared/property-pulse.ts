export type PropertyPulseSnapshot = {
  totalValuePounds: number;
  netYieldPercent: number;
  occupancyPercent: number;
  monthlyCashflowPounds: number;
  riskLevel: "low" | "medium" | "high";
  updatedAt: string;
};

export type EditableAssumptions = {
  vacancyPercent: number;
  maintenancePercent: number;
  stressInterestRatePercent: number;
};

export type PulseInput = {
  totalValuePounds: number;
  grossRentPounds: number;
  financingCostPounds: number;
  maintenanceCostPounds: number;
  occupiedUnits: number;
  totalUnits: number;
};
