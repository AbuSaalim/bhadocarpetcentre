import type { Metadata } from "next";
import SiteShell from "./components/SiteShell";
import { SITE_CONFIG } from "@/data/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "Bhadohi Carpet Centre | Luxury Carpets & Rugs in Thane",
    template: "%s",
  },
  description:
    "Shop Kashmiri silk, Persian, Turkish, wool, shaggy & custom carpets in Thane (NH-848) at direct Bhadohi factory rates from Bhadohi Carpet Centre.",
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
  },
  icons: {
    icon: [
      { url: "/assets/img/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/assets/img/favicon.svg",
    apple: "/assets/img/favicon.svg",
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

const STRUCTURED_DATA_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.domain}/#organization`,
      name: "Bhadohi Carpet Centre",
      url: SITE_CONFIG.domain,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.domain}/assets/img/logo/bhadohi-emblem.png`,
      },
      sameAs: [SITE_CONFIG.thaneShowroom.mapUrl, SITE_CONFIG.domain],
    },
    {
      "@type": "HomeGoodsStore",
      "@id": `${SITE_CONFIG.domain}/#localbusiness`,
      name: "Bhadohi Carpet Centre",
      url: SITE_CONFIG.domain,
      logo: `${SITE_CONFIG.domain}/assets/img/logo/bhadohi-emblem.png`,
      image: `${SITE_CONFIG.domain}/assets/img/rooms/hall-living-silk.jpg`,
      telephone: SITE_CONFIG.phoneDisplay || "+91-98200-00000",
      contactPoint: SITE_CONFIG.phones.map((phone) => ({
        "@type": "ContactPoint",
        telephone: phone.tel,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      })),
      email: SITE_CONFIG.email,
      hasMap: SITE_CONFIG.thaneShowroom.mapUrl,
      priceRange: "₹₹ - ₹₹₹₹",
      parentOrganization: {
        "@id": `${SITE_CONFIG.domain}/#organization`,
      },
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
        latitude: 19.2320833,
        longitude: 73.0076111,
      },
      areaServed: ["Thane", "Mumbai", "Navi Mumbai", "Bhiwandi", "Bhadohi", "India"],
      sameAs: [SITE_CONFIG.thaneShowroom.mapUrl, SITE_CONFIG.domain],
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
            __html: JSON.stringify(STRUCTURED_DATA_GRAPH),
          }}
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
