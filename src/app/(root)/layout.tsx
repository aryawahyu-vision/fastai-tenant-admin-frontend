import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";
import { SidebarProvider } from "@/components/ui/sidebar";
import { SidebarWrapper } from "@/components/sidebar-wrapper";
import { LanguageProvider } from "@/contexts/language-context";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FastAI - Build AI Agents for Your Business",
  description: "FastAI helps SMEs build AI agents to boost their sales and grow their business.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} antialiased`}
      >
        <LanguageProvider>
          <SidebarProvider>
            <SidebarWrapper />
            {children}
          </SidebarProvider>
          <Toaster position="bottom-center" />
        </LanguageProvider>
      </body>
    </html>
  );
}
