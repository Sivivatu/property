import { describe, expect, it, vi } from "vitest";

import { ANALYTICS_CONSENT_KEY, parseConsentValue, readConsent, writeConsent } from "./consent";

describe("analytics consent helpers", () => {
  it("parses invalid values as unset", () => {
    expect(parseConsentValue("random")).toBe("unset");
    expect(parseConsentValue(null)).toBe("unset");
  });

  it("reads and writes consent status", () => {
    const store = new Map<string, string>();
    const storage = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, value);
      }
    };

    writeConsent("accepted", storage);

    expect(store.get(ANALYTICS_CONSENT_KEY)).toBe("accepted");
    expect(readConsent(storage)).toBe("accepted");
  });

  it("does not fail when storage is unavailable", () => {
    const spy = vi.fn();

    writeConsent("declined", undefined);
    expect(readConsent(undefined)).toBe("unset");
    expect(spy).not.toHaveBeenCalled();
  });
});
