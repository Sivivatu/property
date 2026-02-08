import { describe, expect, it } from "vitest";

import { resolveFeatureFlagValue } from "./feature-flags";

describe("resolveFeatureFlagValue", () => {
  it("prefers runtime value when provided", () => {
    expect(resolveFeatureFlagValue("new-dashboard", { "new-dashboard": false }, true)).toBe(true);
  });

  it("falls back to bootstrap flags when runtime is undefined", () => {
    expect(resolveFeatureFlagValue("new-dashboard", { "new-dashboard": true }, undefined)).toBe(true);
    expect(resolveFeatureFlagValue("unknown", {}, undefined)).toBe(false);
  });
});
