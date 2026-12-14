import type { Metadata } from "next";

// The page itself is a client component, so its title and description for search engines live here.
export const metadata: Metadata = {
  title: "Character Skills",
  description: "Compendium of Uncharted Waters Online character skills: effects, requirements and where to learn them.",
  alternates: { canonical: "/db/skills" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
