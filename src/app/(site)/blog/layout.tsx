import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Travel Tips",
  description:
    "Travel tips, packing guides and destination advice from the Travel Roots team, for families, couples, solo travellers and business trips.",
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
