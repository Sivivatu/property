"use client";

import { useEffect, useState } from "react";

import { PropertyPulseCard } from "@/modules/discover/property-pulse-card";
import type { PropertyPulseSnapshot } from "@/lib/types";

type PulseState =
  | { status: "loading" }
  | { status: "ready"; snapshot: PropertyPulseSnapshot }
  | { status: "error" };

export function PropertyPulsePanel() {
  const [state, setState] = useState<PulseState>({ status: "loading" });

  useEffect(() => {
    let active = true;

    void fetch("/api/pulse")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load pulse data");
        }
        return response.json() as Promise<PropertyPulseSnapshot>;
      })
      .then((snapshot) => {
        if (active) {
          setState({ status: "ready", snapshot });
        }
      })
      .catch(() => {
        if (active) {
          setState({ status: "error" });
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (state.status === "loading") {
    return <p className="text-sm text-slate-600">Loading portfolio pulse...</p>;
  }

  if (state.status === "error") {
    return <p className="text-sm text-red-700">Could not load pulse data right now.</p>;
  }

  return <PropertyPulseCard title="UK Portfolio Pulse" snapshot={state.snapshot} />;
}
