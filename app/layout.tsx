import type { Metadata } from "next";
import { Geist, Geist_Mono, Qwitcher_Grypen } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const qwitcherGrypen = Qwitcher_Grypen({
  variable: "--font-qwitcher-grypen",
  subsets: ["latin"],
  weight: ["400", "700"],
});
export const metadata: Metadata = {
  title: "DevSpace",
  description:
    "A founder program led by Devlabs and ASU E+I for 7 weeks . 30 startups . 5k Grant",
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "DevSpace powered by Devlabs and ASU E+I",
    description:
      "A founder program led by Devlabs and ASU E+I for 7 weeks . 30 startups . 5k Grant",
    images: [
      {
        url: "/devspace.png",
        width: 1200,
        height: 630,
        alt: "DevSpace",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${qwitcherGrypen.variable} antialiased overflow-x-hidden`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
