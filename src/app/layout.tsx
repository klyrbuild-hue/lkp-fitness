import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
});
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "LKP Fitness — Personal Trainer & Online Coach · Liverpool ONE",
  description:
    "Laura — personal trainer and online coach at The Gym Group, Liverpool ONE. Fat loss, strength, muscle growth, glute growth and Hyrox-style training. Claim your free 30-minute taster session.",
  openGraph: {
    title: "LKP Fitness — PT & Online Coach",
    description:
      "Fat Loss · Strength · Muscle Growth · Glute Growth · Hyrox-Style Training. Based at The Gym Group, Liverpool ONE.",
    images: ["/images/laura-hero.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LKP Fitness — PT & Online Coach",
    description:
      "Just start. It'll be the best thing you ever do. Free 30-min taster session at The Gym Group, Liverpool ONE.",
  },
};

export const viewport: Viewport = {
  themeColor: "#fff7f1",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${inter.variable} ${grotesk.variable} ${instrument.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
