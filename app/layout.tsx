import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://alextopdev.github.io"),
  title: "Alexandru Sirbescu — AI Engineer & Senior Software Engineer",
  description:
    "AI and senior software engineer in Lugoj, Romania, building web applications, APIs and AI automation for clients in Europe and the United States.",
  openGraph: {
    title: "Alexandru Sirbescu",
    description: "AI automation, backend services and full stack development in Lugoj, Romania.",
    url: "https://alextopdev.github.io",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
