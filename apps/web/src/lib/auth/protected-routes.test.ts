import { describe, expect, it } from "vitest";

import { isProtectedPath } from "./protected-routes";

describe("isProtectedPath", () => {
  it("matches protected app paths", () => {
    expect(isProtectedPath("/app")).toBe(true);
    expect(isProtectedPath("/app/deals/123")).toBe(true);
  });

  it("matches protected API app paths", () => {
    expect(isProtectedPath("/api/app")).toBe(true);
    expect(isProtectedPath("/api/app/me")).toBe(true);
  });

  it("does not match public routes", () => {
    expect(isProtectedPath("/")).toBe(false);
    expect(isProtectedPath("/archive")).toBe(false);
    expect(isProtectedPath("/api/pulse")).toBe(false);
  });
});
