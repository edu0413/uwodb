import type { Metadata } from "next";

// The page itself is a client component, so its title and description for search engines live here.
export const metadata: Metadata = {
  title: "Ship Skills",
  description: "All Uncharted Waters Online ship skills: browse, filter and sort by category, mode, vigour and synergy.",
  alternates: { canonical: "/db/ship_skills" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
