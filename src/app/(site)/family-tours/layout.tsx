import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Family Tours",
  description:
    "Explore Travel Roots' family-friendly outbound tour packages, designed with flexible pacing, kid-friendly stays and activities the whole family will enjoy.",
};

export default function FamilyToursLayout({ children }: { children: React.ReactNode }) {
  return children;
}
