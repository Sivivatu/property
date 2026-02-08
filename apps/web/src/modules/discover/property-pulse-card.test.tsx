import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { PropertyPulseCard } from "./property-pulse-card";

describe("PropertyPulseCard", () => {
  it("renders portfolio metrics with accessible labels", () => {
    render(
      <PropertyPulseCard
        title="Pulse Overview"
        snapshot={{
          totalValuePounds: 1250000,
          netYieldPercent: 6.4,
          occupancyPercent: 96.1,
          monthlyCashflowPounds: 5480,
          riskLevel: "medium",
          updatedAt: "2026-02-07T12:00:00.000Z"
        }}
      />
    );

    expect(screen.getByRole("heading", { name: "Pulse Overview" })).toBeVisible();
    expect(screen.getByText("£1,250,000")).toBeVisible();
    expect(screen.getByText("6.4%")).toBeVisible();
    expect(screen.getByText(/Risk Band/i)).toBeVisible();
    expect(screen.getByLabelText("Property pulse card")).toBeVisible();
  });
});
