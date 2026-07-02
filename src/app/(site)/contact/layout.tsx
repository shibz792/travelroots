import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Travel Roots in Dehiwala, Sri Lanka. Call, email, or send us an inquiry to start planning your next trip.",
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
