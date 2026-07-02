import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Travel Roots, Sri Lanka's travel agency for families, couples, solo travellers and business trips, trusted since 2016 for joyful, stress-free outbound adventures.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
