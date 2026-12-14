import type { Metadata } from "next";

// The page itself is a client component, so its title and description for search engines live here.
export const metadata: Metadata = {
  title: "Sailor Equipment",
  description: "Uncharted Waters Online sailor equipment: stats, effects and where to get it.",
  alternates: { canonical: "/db/sailor_equipment" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
