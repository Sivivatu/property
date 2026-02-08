import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

function assertIdentity(identity: { subject: string } | null) {
  if (!identity?.subject) {
    throw new Error("Unauthorized");
  }

  return identity.subject;
}

export const getCurrentProfile = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    const userId = assertIdentity(identity);

    const profile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    return profile ?? null;
  }
});

export const upsertCurrentProfile = mutation({
  args: {
    emailAddress: v.optional(v.union(v.string(), v.null())),
    firstName: v.optional(v.union(v.string(), v.null())),
    lastName: v.optional(v.union(v.string(), v.null()))
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    const userId = assertIdentity(identity);

    const existing = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    const payload = {
      userId,
      emailAddress: args.emailAddress ?? null,
      firstName: args.firstName ?? null,
      lastName: args.lastName ?? null,
      updatedAt: new Date().toISOString()
    };

    if (existing?._id) {
      await ctx.db.patch(existing._id, payload);
      return existing._id;
    }

    return await ctx.db.insert("userProfiles", payload);
  }
});
