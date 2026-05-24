import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LearnFlow — Student Dashboard",
  description:
    "A next-gen learning platform dashboard for students to track courses, progress, and daily streaks.",
  keywords: ["learning", "dashboard", "courses", "education", "progress"],
  openGraph: {
    title: "LearnFlow — Student Dashboard",
    description: "Track your courses, streaks, and learning progress in one place.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
