import type { Metadata } from "next";

// The page itself is a client component, so its title and description for search engines live here.
export const metadata: Metadata = {
  title: "Railways & Investment",
  description: "Uncharted Waters Online railways and investment: threshold effects and fares.",
  alternates: { canonical: "/db/railways" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
