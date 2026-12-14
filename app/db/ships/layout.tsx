import type { Metadata } from "next";

// The page itself is a client component, so its title and description for search engines live here.
export const metadata: Metadata = {
  title: "Ships",
  description: "Every Uncharted Waters Online ship: compare stats, capacity, cannons, crew, skills and more.",
  alternates: { canonical: "/db/ships" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
