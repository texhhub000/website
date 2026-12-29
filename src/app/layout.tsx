import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hirely — Find work that works for you",
  description:
    "Discover trusted jobs across India, connect with great employers, and take your next career step with Hirely.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
