import type { EditableAssumptions, PropertyPulseSnapshot, PulseInput } from "../src/shared/property-pulse";

export const DEFAULT_ASSUMPTIONS: EditableAssumptions = {
  vacancyPercent: 5,
  maintenancePercent: 8,
  stressInterestRatePercent: 6
};

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export function normalizeAssumptions(input: EditableAssumptions): EditableAssumptions {
  return {
    vacancyPercent: clamp(input.vacancyPercent, 0, 35),
    maintenancePercent: clamp(input.maintenancePercent, 0, 35),
    stressInterestRatePercent: clamp(input.stressInterestRatePercent, 0, 20)
  };
}

export function calculatePortfolioPulse(input: PulseInput, assumptions: EditableAssumptions): PropertyPulseSnapshot {
  const normalized = normalizeAssumptions(assumptions);
  const occupancyPercent = input.totalUnits <= 0 ? 0 : (input.occupiedUnits / input.totalUnits) * 100;
  const vacancyDrag = input.grossRentPounds * (normalized.vacancyPercent / 100);
  const maintenanceDrag = input.grossRentPounds * (normalized.maintenancePercent / 100);
  const monthlyCashflowPounds = input.grossRentPounds - vacancyDrag - maintenanceDrag - input.financingCostPounds - input.maintenanceCostPounds;
  const netYieldPercent = input.totalValuePounds <= 0 ? 0 : (monthlyCashflowPounds * 12 * 100) / input.totalValuePounds;

  const riskLevel: PropertyPulseSnapshot["riskLevel"] =
    normalized.stressInterestRatePercent > 8 || netYieldPercent < 4 ? "high" : netYieldPercent < 6 ? "medium" : "low";

  return {
    totalValuePounds: input.totalValuePounds,
    netYieldPercent,
    occupancyPercent,
    monthlyCashflowPounds,
    riskLevel,
    updatedAt: new Date().toISOString()
  };
}
