import type { Metadata } from "next";
import SiteShell from "./components/SiteShell";
import { SITE_CONFIG } from "@/data/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default:
      "Bhadohi Carpet Centre Thane | Kashmiri Silk, Persian, Turkish & Custom Carpets",
    template: "%s | Bhadohi Carpet Centre Thane",
  },
  description:
    "Shop authentic handmade Kashmiri silk, Iranian, Turkish, hand-tufted wool, shaggy, powerloom & custom aada-teda carpets in Thane (NH-848, Near White House Furniture). Multi-generational Bhadohi weavers at direct factory prices.",
  keywords: [
    "carpet shop in Thane",
    "Bhadohi Carpet Centre Thane",
    "Kashmiri silk carpets Thane",
    "custom aada teda carpets Thane",
    "wall to wall carpet Thane",
    "hand tufted wool rug Thane",
    "shaggy carpet Thane",
    "Persian Turkish carpet Mumbai",
    "carpet showroom Kalher Kasheli NH 848",
    "Elara Mogul Royal carpet catalogue",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/assets/img/favicon.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    locale: "en_IN",
    url: SITE_CONFIG.domain,
    images: [
      {
        url: "/assets/img/rooms/hall-living-silk.jpg",
        width: 1100,
        height: 733,
        alt: "Bhadohi Carpet Centre Thane Showroom",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhadohi Carpet Centre Thane | Luxury Handcrafted & Custom Carpets",
    description:
      "Authentic Kashmiri silk, Persian, Turkish, hand-tufted wool & custom aada-teda carpets at direct Bhadohi factory rates in Thane.",
    images: ["/assets/img/rooms/hall-living-silk.jpg"],
  },
};

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "HomeGoodsStore",
  name: "Bhadohi Carpet Centre",
  url: SITE_CONFIG.domain,
  email: SITE_CONFIG.email,
  image: `${SITE_CONFIG.domain}/assets/img/rooms/hall-living-silk.jpg`,
  priceRange: "₹₹ - ₹₹₹₹",
  description:
    "Multi-generational carpet manufacturers from Bhadohi offering Kashmiri silk, Iranian & Turkish carpets, hand-tufted wool rugs, shaggy carpets, powerloom catalogues, wall-to-wall carpeting, and custom aada-teda rugs in Thane & Mumbai MMR.",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Near White House Furniture, NH-848 (Thane–Bhiwandi Road), Kalher–Kasheli Bridge, Pimplas",
    addressLocality: "Thane",
    addressRegion: "MH",
    postalCode: "421302",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.26848,
    longitude: 73.03682,
  },
  areaServed: ["Thane", "Mumbai", "Navi Mumbai", "Bhiwandi", "Bhadohi", "India"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "21:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="image"
          href="/assets/img/rooms/hall-living-silk.jpg"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&display=swap"
        />
        <link rel="stylesheet" href="/assets/css/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/css/fontawesome.min.css" />
        <link rel="stylesheet" href="/assets/css/animation.css" />
        <link rel="stylesheet" href="/assets/css/swiper.min.css" />
        <link rel="stylesheet" href="/assets/css/main.css" />
        <link rel="stylesheet" href="/assets/css/custom-carpet.css" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA),
          }}
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
