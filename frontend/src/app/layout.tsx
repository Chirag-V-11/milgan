import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientLayout from './ClientLayout';
import { UserProvider } from '@/context/UserContext';
import { CartProvider } from '@/context/CartContext';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://milganfoods.com"),
  title: {
    default: "Milgan Foods | Pure Vedic Bilona Ghee",
    template: "%s | Milgan Foods",
  },
  description: "Experience the liquid gold of ancient heritage, traditionally churned and slow-cooked to perfection by Milgan Foods. 100% Pure Vedic Bilona Ghee.",
  keywords: ["Milgan Foods", "Vedic Ghee", "Vedic Bilona Ghee", "Pure Desi Ghee", "Organic Ghee India", "Tumkur Ghee"],
  authors: [{ name: "Milgan Foods" }],
  creator: "Milgan Foods",
  publisher: "Milgan Foods",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "https://milganfoods.com",
  },
  icons: {
    icon: "/image/milgan logo-0.png",
    apple: "/image/milgan logo-0.png",
  },
  openGraph: {
    title: "Milgan Foods | Pure Vedic Bilona Ghee",
    description: "Experience the liquid gold of ancient heritage, traditionally churned and slow-cooked to perfection by Milgan Foods.",
    url: "https://milganfoods.com",
    siteName: "Milgan Foods",
    images: [
      {
        url: "/image/milgan logo-0.png",
        width: 1200,
        height: 630,
        alt: "Milgan Pure Vedic Ghee",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Milgan Foods | Pure Vedic Bilona Ghee",
    description: "Experience the liquid gold of ancient heritage, traditionally churned and slow-cooked to perfection by Milgan Foods.",
    images: ["/image/milgan logo-0.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://milganfoods.com/#organization",
      "name": "Milgan Foods",
      "url": "https://milganfoods.com",
      "logo": "https://milganfoods.com/image/milgan%20logo-0.png",
      "description": "Artisanal producers of pure Vedic Bilona Ghee traditionally churned in Karnataka, India.",
      "telephone": "+91 81232 82168",
      "email": "info@milganfoods.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "NO-5, Ramanna Layout, Gangasandra Main Road, Maralur",
        "addressLocality": "Tumkur",
        "addressRegion": "Karnataka",
        "postalCode": "572105",
        "addressCountry": "IN"
      }
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://milganfoods.com/#localbusiness",
      "name": "Milgan Foods",
      "image": "https://milganfoods.com/image/milgan%20logo-0.png",
      "telephone": "+91 81232 82168",
      "email": "info@milganfoods.com",
      "priceRange": "₹₹",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "NO-5, Ramanna Layout, Gangasandra Main Road, Maralur",
        "addressLocality": "Tumkur",
        "addressRegion": "Karnataka",
        "postalCode": "572105",
        "addressCountry": "IN"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-background text-foreground min-h-screen">
        <UserProvider>
          <CartProvider>
            <ClientLayout>
              {children}
            </ClientLayout>
          </CartProvider>
        </UserProvider>
      </body>
    </html>
  );
}

