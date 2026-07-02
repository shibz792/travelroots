"use client";

import { useTransition } from "react";
import { updateInquiryStatus } from "@/app/admin/(dashboard)/inquiries/actions";

const statusStyles: Record<string, string> = {
  new: "bg-brand-coral/10 text-brand-coral-dark",
  contacted: "bg-brand-blue/10 text-brand-blue",
  closed: "bg-muted text-muted-foreground",
};

export function InquiryStatusSelect({ id, status }: { id: string; status: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <select
      value={status}
      disabled={isPending}
      onChange={(e) => startTransition(() => updateInquiryStatus(id, e.target.value))}
      className={`rounded-full border-0 px-3 py-1.5 text-xs font-bold capitalize focus:outline-none focus:ring-2 focus:ring-primary/40 ${
        statusStyles[status] ?? statusStyles.new
      }`}
    >
      <option value="new">New</option>
      <option value="contacted">Contacted</option>
      <option value="closed">Closed</option>
    </select>
  );
}
