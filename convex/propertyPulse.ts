import * as convexServer from "convex/server";

import type { EditableAssumptions, PulseInput } from "../src/shared/property-pulse";
import { calculatePortfolioPulse, DEFAULT_ASSUMPTIONS, normalizeAssumptions } from "./propertyPulse.logic";

type QueryChain = {
  withIndex: (indexName: string, callback: (q: { eq: (key: string, value: string) => unknown }) => unknown) => QueryChain;
  order: (direction: "asc" | "desc") => QueryChain;
  first: () => Promise<Record<string, number | string> | null>;
};

type DbLike = {
  query: (tableName: string) => QueryChain;
  patch: (id: string, value: Record<string, number | string>) => Promise<void>;
  insert: (tableName: string, value: Record<string, number | string>) => Promise<string>;
};

type QueryContextLike = { db: DbLike };
type MutationContextLike = { db: DbLike };

const queryFactory: <T>(handler: T) => T =
  (convexServer as unknown as { queryGeneric?: <T>(handler: T) => T; query?: <T>(handler: T) => T }).queryGeneric ??
  (convexServer as unknown as { query?: <T>(handler: T) => T }).query ??
  ((handler) => handler);

const mutationFactory: <T>(handler: T) => T =
  (convexServer as unknown as { mutationGeneric?: <T>(handler: T) => T; mutation?: <T>(handler: T) => T }).mutationGeneric ??
  (convexServer as unknown as { mutation?: <T>(handler: T) => T }).mutation ??
  ((handler) => handler);

export async function getPortfolioPulseHandler(ctx: QueryContextLike, args: { userId: string }) {
  const pulseRow = await ctx.db
    .query("portfolioPulses")
    .withIndex("by_user", (q) => q.eq("userId", args.userId))
    .order("desc")
    .first();

  const assumptionsRow = await ctx.db
    .query("assumptions")
    .withIndex("by_user", (q) => q.eq("userId", args.userId))
    .order("desc")
    .first();

  const basePulse: PulseInput = {
    totalValuePounds: Number(pulseRow?.totalValuePounds ?? 1_900_000),
    grossRentPounds: Number(pulseRow?.grossRentPounds ?? 18_900),
    financingCostPounds: Number(pulseRow?.financingCostPounds ?? 6_300),
    maintenanceCostPounds: Number(pulseRow?.maintenanceCostPounds ?? 2_100),
    occupiedUnits: Number(pulseRow?.occupiedUnits ?? 64),
    totalUnits: Number(pulseRow?.totalUnits ?? 68)
  };

  const assumptions = normalizeAssumptions({
    vacancyPercent: Number(assumptionsRow?.vacancyPercent ?? DEFAULT_ASSUMPTIONS.vacancyPercent),
    maintenancePercent: Number(assumptionsRow?.maintenancePercent ?? DEFAULT_ASSUMPTIONS.maintenancePercent),
    stressInterestRatePercent: Number(assumptionsRow?.stressInterestRatePercent ?? DEFAULT_ASSUMPTIONS.stressInterestRatePercent)
  });

  return calculatePortfolioPulse(basePulse, assumptions);
}

export async function upsertAssumptionsHandler(
  ctx: MutationContextLike,
  args: { userId: string; assumptions: EditableAssumptions }
) {
  const normalized = normalizeAssumptions(args.assumptions);

  const existing = await ctx.db
    .query("assumptions")
    .withIndex("by_user", (q) => q.eq("userId", args.userId))
    .order("desc")
    .first();

  const payload = {
    userId: args.userId,
    ...normalized,
    updatedAt: new Date().toISOString()
  };

  if (existing?._id && typeof existing._id === "string") {
    await ctx.db.patch(existing._id, payload);
  } else {
    await ctx.db.insert("assumptions", payload);
  }

  return normalized;
}

export const getPortfolioPulse = queryFactory(getPortfolioPulseHandler);
export const upsertAssumptions = mutationFactory(upsertAssumptionsHandler);
