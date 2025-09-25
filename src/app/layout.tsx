import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Hardik Patel - Top Canadian Realtor | Find Your Dream Home in Canada",
  description: "Hardik Patel is a licensed Canadian realtor with 10+ years experience helping families buy and sell homes across Toronto, Vancouver, Calgary, and Montreal. Get expert guidance, exclusive listings, and trusted advice for your real estate journey.",
  keywords: "Canadian realtor, Toronto real estate, Vancouver homes, Calgary properties, Montreal real estate, Hardik Patel realtor, home buying Canada, house selling, real estate agent, property listings, real estate consultation",
  authors: [{ name: "Hardik Patel" }],
  creator: "Hardik Patel - Canadian Realtor",
  publisher: "Hardik Patel Real Estate",
  robots: "index, follow",
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' }
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ],
    other: [
      { rel: 'mask-icon', url: '/favicon.svg', color: '#1E3A8A' }
    ]
  },
  openGraph: {
    title: "Hardik Patel - Top Canadian Realtor | Find Your Dream Home in Canada",
    description: "Licensed Canadian realtor with 10+ years experience. Expert guidance for buying and selling homes across major Canadian cities. Free consultation available.",
    url: "https://vikaspatelrealtor.ca",
    siteName: "Hardik Patel Real Estate",
    images: [
      {
        url: "/realtor/hardik-patel.png",
        width: 500,
        height: 600,
        alt: "Hardik Patel - Professional Canadian Realtor",
      },
    ],
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hardik Patel - Top Canadian Realtor",
    description: "Licensed Canadian realtor with 10+ years experience helping families find their dream homes.",
    images: ["/realtor/vikas-patel.png"],
  },
  alternates: {
    canonical: "https://vikaspatelrealtor.ca",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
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
