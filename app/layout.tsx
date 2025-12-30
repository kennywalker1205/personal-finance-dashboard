import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MainNav } from "@/components/MainNav";
import { cn } from "@/lib/utils";

import { ThemeProvider } from "@/components/theme-provider";
import { ModeToggle } from "@/components/mode-toggle";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Personal Finance Risk Dashboard",
  description: "Visualize risk and potential returns for different asset classes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("min-h-screen bg-background font-sans antialiased", inter.className)}>
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
          <div className="flex min-h-screen flex-col">
            <header className="border-b">
              <div className="flex h-16 items-center px-4">
                 <h2 className="mr-6 text-xl font-bold tracking-tight">RiskDash</h2>
                 <MainNav className="mx-6" />
                 <div className="ml-auto flex items-center space-x-4">
                    <ModeToggle />
                 </div>
              </div>
            </header>
            <main className="flex-1 space-y-4 p-8 pt-6">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
