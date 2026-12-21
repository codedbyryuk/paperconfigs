import type { Metadata } from "next";
import "./globals.css";
import { SearchProvider } from "@/context/searchContext";
import { Analytics } from "@vercel/analytics/next"

export const metadata: Metadata = {
  title: {
    default: "PaperConfigs",
    template: "%s | PaperConfigs",
  },
  description:
    "Discover, share and download community-made Paper Launcher configurations.",
  openGraph: {
    title: "PaperConfigs",
    description:
      "Discover and share Paper Launcher configurations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>

        <SearchProvider>
          {children}
        </SearchProvider>
        <Analytics />
      </body>
    </html>
  );
}