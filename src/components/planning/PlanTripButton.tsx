"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { usePlanning, type PlanningPrefill } from "@/components/planning/PlanningProvider";

export function PlanTripButton({
  children,
  className,
  size,
  variant,
  prefill,
  onClickExtra,
}: {
  children: ReactNode;
  className?: string;
  size?: "default" | "sm" | "lg" | "icon";
  variant?: "default" | "outline" | "secondary" | "ghost" | "link" | "destructive";
  prefill?: PlanningPrefill;
  onClickExtra?: () => void;
}) {
  const { open } = usePlanning();

  return (
    <Button
      type="button"
      size={size}
      variant={variant}
      className={className}
      onClick={() => {
        onClickExtra?.();
        open(prefill);
      }}
    >
      {children}
    </Button>
  );
}
