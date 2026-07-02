import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A gallery of happy travel moments from Travel Roots' tours across Thailand, Malaysia, Azerbaijan, Vietnam and Egypt.",
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
