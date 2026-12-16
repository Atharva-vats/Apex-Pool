import type { Metadata } from "next";
import "./globals.css";
import { SyndicateProvider } from "@/context/SyndicateStore";

export const metadata: Metadata = {
  title: "Apex Pool — Collective Car Acquisition in India",
  description:
    "Aggregate verified buyers in Delhi NCR, Gurugram, Mumbai, and Bengaluru to command direct dealer fleet pricing of ₹40,000 to ₹1,35,000+ off authorized dealership quotes.",
  keywords: [
    "group car buying India",
    "carpool syndicate",
    "fleet pricing for individuals",
    "Creta N Line group buy",
    "Mahindra XUV700 group discount",
    "Tata Harrier Dark fleet deal",
    "Skoda Virtus GT bulk discount",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-canvas text-ink-primary antialiased font-sans min-h-screen">
        <SyndicateProvider>{children}</SyndicateProvider>
      </body>
    </html>
  );
}
