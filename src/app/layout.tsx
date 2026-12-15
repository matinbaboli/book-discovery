import type { Metadata } from "next";
import { Edu_TAS_Beginner, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const EduTASBeginner = Edu_TAS_Beginner({
  variable: "--font-Edu-loaded",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const InterFont = Inter({
  variable: "--font-Inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "book-discovery-app",
  description: "Find the books you love.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${EduTASBeginner.variable} ${InterFont.variable} antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Navbar />

        {children}
      </body>
    </html>
  );
}
