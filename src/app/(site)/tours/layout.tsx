import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Tours",
  description:
    "Browse Travel Roots' outbound tour packages across Thailand, Malaysia, Azerbaijan, Vietnam and Egypt. Filter by destination, tag or budget.",
};

export default function ToursLayout({ children }: { children: React.ReactNode }) {
  return children;
}
