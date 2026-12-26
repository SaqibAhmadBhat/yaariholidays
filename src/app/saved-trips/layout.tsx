import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Saved Kashmir Trips",
  description: "Your locally saved Kashmir packages and custom trip planner itineraries.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function SavedTripsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
