import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SiteShell } from "@/components/SiteShell";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "WebDocs - HTML, CSS & WordPress Reference",
  description:
    "A comprehensive reference site for HTML tags, CSS properties, and WordPress/Elementor development.",
  keywords: ["HTML", "CSS", "WordPress", "Elementor", "web development", "coding", "tutorial"],
  openGraph: {
    title: "WebDocs - HTML, CSS & WordPress Reference",
    description: "A comprehensive reference site for HTML tags, CSS properties, and WordPress/Elementor development.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased min-h-screen flex flex-col`}>
        <ThemeProvider>
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
      </body>
    </html>
  );
}