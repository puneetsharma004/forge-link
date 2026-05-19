import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"

const geistFont = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "LinkForge | Dashboard",
  description: "Transform long URLs into powerful, trackable assets in seconds.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistFont.variable} ${jetbrainsMono.variable} dark antialiased`}
    >
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
      </head>
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <Toaster />
        {children}
      </body>
    </html>
  );
}
