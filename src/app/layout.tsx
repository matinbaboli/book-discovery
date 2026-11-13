import type { Metadata } from "next";
import { Edu_TAS_Beginner, Inter } from "next/font/google";
import "./globals.css";

const EduTASBeginner = Edu_TAS_Beginner({
  variable: "--font-Edu-TAS-Beginner",
  subsets: ["latin"],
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
      className={`${EduTASBeginner.variable} ${InterFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
