import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar"; // ✅ add this line
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.uwodb.indiesatwar.com"),
  title: { default: "UWO Database - Indies at War", template: "%s · UWO Database" },
  description: "Unofficial Uncharted Waters Online database and guides: ships, skills, ship skills, equipment and railways.",
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "UWO Database - Indies at War",
    type: "website",
    images: [{ url: "/images/indiesatwar-beta.jpg", width: 640, height: 360 }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "serif",
          color: "#1a1a1a",
          backgroundImage: "url('/textures/map-parchment.png')",
          backgroundRepeat: "repeat",
          backgroundSize: "cover",
          minHeight: "100vh",
        }}
      >
        {/* ✅ Navbar now appears on every page */}
        <Navbar />
        {children}
        <Footer /> 
      </body>
    </html>
  );
}
