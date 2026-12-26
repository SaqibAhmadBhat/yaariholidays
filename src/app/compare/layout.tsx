import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compare Kashmir Packages",
  description: "Side-by-side comparison of your selected Kashmir holiday itineraries.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function CompareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
