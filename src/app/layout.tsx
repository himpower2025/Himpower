import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Himpower · Websites, Custom Apps & Art & AI Education",
    template: "%s · Himpower",
  },
  description:
    "Himpower builds and updates websites for any business—from schools and publishers to travel agencies and more—develops apps like POS, EPS-TOPIK, Sound Shepherd, and Class Bridge plus custom apps, and teaches Art and AI.",
  metadataBase: new URL("https://himpower.studio"),
  openGraph: {
    title: "Himpower · Websites, Custom Apps & Art & AI Education",
    description:
      "Websites built and updated for any business. Apps in development plus custom app builds. Clear Art & AI education.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Himpower · Websites, Custom Apps & Art & AI Education",
    description:
      "Websites built and updated for any business. Apps in development plus custom app builds. Clear Art & AI education.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#0F172A]">
        {children}
      </body>
    </html>
  );
}
