import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SYNAPSE DAILY — AI Intelligence Brief",
  description: "Daily insights from the bleeding edge of artificial intelligence. Trending repositories, Reddit sentiment, and out-of-the-box concepts.",
  keywords: ["AI", "machine learning", "GitHub", "trending", "tech intelligence"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
