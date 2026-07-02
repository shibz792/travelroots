"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export interface PlanningPrefill {
  destination?: string;
  tourSlug?: string;
  tourTitle?: string;
}

interface PlanningContextValue {
  isOpen: boolean;
  prefill: PlanningPrefill;
  open: (prefill?: PlanningPrefill) => void;
  close: () => void;
}

const PlanningContext = createContext<PlanningContextValue | null>(null);

export function PlanningProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<PlanningPrefill>({});

  function open(next?: PlanningPrefill) {
    setPrefill(next ?? {});
    setIsOpen(true);
  }

  function close() {
    setIsOpen(false);
  }

  return (
    <PlanningContext.Provider value={{ isOpen, prefill, open, close }}>
      {children}
    </PlanningContext.Provider>
  );
}

export function usePlanning() {
  const ctx = useContext(PlanningContext);
  if (!ctx) {
    throw new Error("usePlanning must be used within a PlanningProvider");
  }
  return ctx;
}
