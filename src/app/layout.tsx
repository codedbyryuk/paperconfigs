import type { Metadata } from "next";
import "./globals.css";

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
      <body>{children}</body>
    </html>
  );
}