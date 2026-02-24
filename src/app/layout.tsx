import { Analytics } from "@vercel/analytics/react"
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

// Load Inter font for non-Apple devices
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Dipanshu Sharma Portfolio",
  description: "Interactive AI-powered portfolio showcasing my skills, experience, and projects",
  keywords: [
    "Dipanshu Sharma",
    "Portfolio",
    "Senior Software Engineer",
    "Full Stack Developer",
    "AI",
    "Interactive",
    "Node.js",
    "TypeScript",
    "Next.js",
    "React"
  ],
  authors: [
    {
      name: "Dipanshu Sharma",
      url: "https://www.linkedin.com/in/sdipanshu/",
    },
  ],
  creator: "Dipanshu Sharma",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Dipanshu Sharma Portfolio",
    description: "Interactive AI-powered portfolio showcasing my skills, experience, and projects",
    siteName: "Dipanshu Sharma Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dipanshu Sharma Portfolio",
    description: "Interactive AI-powered portfolio showcasing my skills, experience, and projects",
  },
  icons: {
    icon: [
      {
        url: "/favicon.svg",
        sizes: "any",
      }
    ],
    shortcut: "/favicon.svg?v=2",
    apple: "/apple-touch-icon.svg?v=2",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <link rel="icon" href="/favicon.svg" sizes="any" />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          inter.variable,
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          <main className="flex min-h-screen flex-col">
            {children}
          </main>
          <Toaster />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}