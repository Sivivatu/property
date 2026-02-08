import { describe, expect, it } from "vitest";

import { getPortfolioPulseHandler, upsertAssumptionsHandler } from "./propertyPulse";

function makeQueryResult(result: Record<string, number | string> | null) {
  return {
    withIndex: () => makeQueryResult(result),
    order: () => makeQueryResult(result),
    first: async () => result
  };
}

describe("propertyPulse handlers", () => {
  it("calculates a pulse from stored rows", async () => {
    const ctx = {
      db: {
        query: (tableName: string) => {
          if (tableName === "portfolioPulses") {
            return makeQueryResult({
              totalValuePounds: 3_000_000,
              grossRentPounds: 24_000,
              financingCostPounds: 6_000,
              maintenanceCostPounds: 1_800,
              occupiedUnits: 77,
              totalUnits: 80
            });
          }

          return makeQueryResult({
            vacancyPercent: 4,
            maintenancePercent: 7,
            stressInterestRatePercent: 6
          });
        },
        patch: async () => undefined,
        insert: async () => "inserted"
      }
    };

    const result = await getPortfolioPulseHandler(ctx, { userId: "investor_1" });

    expect(result.totalValuePounds).toBe(3_000_000);
    expect(result.occupancyPercent).toBeCloseTo(96.25, 2);
    expect(result.monthlyCashflowPounds).toBeGreaterThan(0);
  });

  it("normalizes assumptions before writing", async () => {
    let insertPayload: Record<string, number | string> | undefined;

    const ctx = {
      db: {
        query: () => makeQueryResult(null),
        patch: async () => undefined,
        insert: async (_tableName: string, payload: Record<string, number | string>) => {
          insertPayload = payload;
          return "inserted";
        }
      }
    };

    const result = await upsertAssumptionsHandler(ctx, {
      userId: "investor_2",
      assumptions: {
        vacancyPercent: -8,
        maintenancePercent: 55,
        stressInterestRatePercent: 21
      }
    });

    expect(result).toEqual({
      vacancyPercent: 0,
      maintenancePercent: 35,
      stressInterestRatePercent: 20
    });
    expect(insertPayload?.vacancyPercent).toBe(0);
  });
});
