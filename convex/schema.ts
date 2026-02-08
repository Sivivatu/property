import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  portfolioPulses: defineTable({
    userId: v.string(),
    totalValuePounds: v.number(),
    grossRentPounds: v.number(),
    financingCostPounds: v.number(),
    maintenanceCostPounds: v.number(),
    occupiedUnits: v.number(),
    totalUnits: v.number(),
    updatedAt: v.string()
  }).index("by_user", ["userId"]),
  assumptions: defineTable({
    userId: v.string(),
    vacancyPercent: v.number(),
    maintenancePercent: v.number(),
    stressInterestRatePercent: v.number(),
    updatedAt: v.string()
  }).index("by_user", ["userId"]),
  userProfiles: defineTable({
    userId: v.string(),
    emailAddress: v.union(v.string(), v.null()),
    firstName: v.union(v.string(), v.null()),
    lastName: v.union(v.string(), v.null()),
    updatedAt: v.string()
  }).index("by_user", ["userId"])
});
