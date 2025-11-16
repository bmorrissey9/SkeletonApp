import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import { GloveStatusProvider } from "@/components/GloveStatusProvider";

export const metadata: Metadata = {
  title: "Skeleton - Hand Rehabilitation Companion",
  description: "Modern rehabilitation companion for hand injury recovery with AI-powered assistance",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-background text-foreground min-h-screen" suppressHydrationWarning>
        <GloveStatusProvider>
          <Navigation />
          <main className="pt-20">
            {children}
          </main>
        </GloveStatusProvider>
      </body>
    </html>
  );
}

