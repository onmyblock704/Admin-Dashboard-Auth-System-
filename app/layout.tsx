import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { TooltipProvider } from "@/components/ui/tooltip";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ShuaPress",
  description: "Admin dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider 
        attribute="class"
         defaultTheme="system" 
         enableSystem
         disableTransitionOnChange
         >

        <TooltipProvider>
          {children}
        </TooltipProvider>

        {/* Sonner Toaster (only once) */}
        <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
