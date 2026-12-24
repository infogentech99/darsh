import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://darsh-zeta.vercel.app/"),

  openGraph: {
    title: "Darsh",
    description: "Join us for a beautiful celebration of tradition and blessings. 27 January 2027",
    url: "https://darsh-zeta.vercel.app/",
    siteName: "InviteArc",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Darsh",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Darsh",
    description: "Join us for a beautiful celebration of tradition and blessings. 27 January 2027",
    images: ["/og.jpg"],
  },

  other: {
    "og:image:secure_url": "https://darsh-zeta.vercel.app/og.jpg",
    "og:image:type": "image/jpg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}