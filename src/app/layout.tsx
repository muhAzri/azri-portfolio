import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Mona_Sans } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, keywords, profile, socials } from "@/lib/content";
import { siteSchema } from "@/lib/schema";
import "./globals.css";

const mona = Mona_Sans({ variable: "--font-mona", subsets: ["latin"], axes: ["wdth"] });
const instrument = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400" });

const title = `${profile.name} | ${profile.role} (Android, iOS, Flutter)`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | Muhammad Azri",
  },
  description: profile.description,
  applicationName: `${profile.shortName} Portfolio`,
  authors: [{ name: profile.name, url: socials.github }],
  creator: profile.name,
  keywords,
  openGraph: {
    type: "profile",
    url: SITE_URL,
    title,
    description: profile.description,
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.description,
  },
  robots: { index: true, follow: true },
  verification: {
    google: "EZm70dLzc4lNjM_NqwkuWGB1EEX90fH7krkljsZlZZ8",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f0e6" },
    { media: "(prefers-color-scheme: dark)", color: "#1b1f15" },
  ],
  colorScheme: "light dark",
};

// Runs before first paint so the saved theme never flashes the wrong colors.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${mona.variable} ${instrument.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh">
        <JsonLd data={siteSchema} />
        {children}
      </body>
    </html>
  );
}
