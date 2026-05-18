import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"

const InterSans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});


export const metadata = {
  title: "Forge Link",
  description: "Created by Puneet Sharma",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${InterSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
      <Toaster />
      {children}
      </body>
    </html>
  );
}
