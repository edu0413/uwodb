import type { Metadata } from "next";

// The page itself is a client component, so its title and description for search engines live here.
export const metadata: Metadata = {
  title: "Player Equipment",
  description: "Filter Uncharted Waters Online player equipment and build the best set.",
  alternates: { canonical: "/db/equipment" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
