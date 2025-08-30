import 'reflect-metadata';
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/shared/components/navbar";
import { Footer } from "@/shared/components/footer";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/shared/components/theme-provider";
import AuthProvider from "@/components/providers/AuthProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Frontend Eco - Modern E-commerce Platform",
  description: "A modern ecommerce platform built with Next.js 15, TypeScript, and TailwindCSS following Clean Architecture and Domain-Driven Design principles",
  keywords: "ecommerce, nextjs, typescript, tailwindcss, clean architecture, ddd",
  authors: [{ name: "Frontend Eco Team" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <AuthProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
            <Toaster />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
