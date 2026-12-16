import type { Metadata, Viewport } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { resume } from "@/data/resume";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const title = `${resume.name} — ${resume.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title,
  description: resume.siteDescription,
  authors: [{ name: resume.name, url: resume.github }],
  keywords: ["Kevin Rey Tabada", "Full Stack Developer", "PHP", "Laravel", "Vue.js", "Next.js", "Portfolio", "Cebu"],
  openGraph: {
    type: "website",
    title,
    description: resume.siteDescription,
    siteName: resume.name,
    locale: "en_PH",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: resume.siteDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#6d28d9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <body className="font-sans antialiased">
        <noscript>
          <style>{`.reveal{opacity:1;transform:none}`}</style>
        </noscript>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
