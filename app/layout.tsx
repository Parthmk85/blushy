import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://datanvala.com"),

  title: {
    default: "Datanvala – Neem & Karanj Datun | Datan Vala Bhavnagar Gujarat",
    template: "%s | Datanvala – Datan Vala Bhavnagar",
  },

  description:
    "Datanvala – Bhavnagar Gujarat ka sabse bharosemand datan vala. Shudh neem datun aur karanj datun ghar baithe mangwao. Natural toothbrush, strong teeth, healthy gums. Order karo datanvala.com se.",

  keywords: [
    "datanvala",
    "datan vala",
    "datun",
    "neem datun",
    "karanj datun",
    "datanvala bhavnagar",
    "datan vala bhavnagar",
    "datun bhavnagar",
    "datun gujarat",
    "neem datun gujarat",
    "karanj datun gujarat",
    "datanvala gujarat",
    "datan vala gujarat",
    "datun ahmedabad",
    "neem datun ahmedabad",
    "datun surat",
    "neem datun surat",
    "datun vadodara",
    "datun rajkot",
    "datun gandhinagar",
    "datun junagadh",
    "datun online india",
    "neem datun online",
    "karanj datun online",
    "datun online india",
    "organic datun",
    "natural datun",
    "ayurvedic datun",
    "neem toothbrush",
    "natural toothbrush india",
    "neem stick teeth",
    "miswak india",
    "datun buy online",
    "datun price",
    "neem ki datan",
    "karanj ki datan",
    "datan",
    "daatan",
    "daatun",
    "neem ni datan",
    "karanj ni datan",
    "dantmanjan natural",
    "natural teeth cleaning",
    "teeth whitening natural india",
    "strong teeth india",
    "healthy gums india",
    "ayurvedic oral care gujarat",
    "herbal dental care gujarat",
    "bhavnagar gujarat",
    "bhavnagar",
    "gujarat natural products",
    "gujarat ayurvedic",
    "neem datun delivery gujarat",
    "buy datun online gujarat",
    "datun ghar bethe mangwao",
    "chewing stick",
    "neem chewing stick",
    "karanj chewing stick",
    "datun chewing stick",
    "neem chewing stick india",
    "babool datun",
    "giloy datun",
    "plaque prevention datun",
    "plaque formation",
    "bleeding gums datun",
    "sensitive teeth datun",
    "anti-carcinogenic neem",
    "antioxidant datun",
    "antiseptic datun",
    "anti-inflammatory datun",
  ],

  authors: [{ name: "Datanvala", url: "https://datanvala.com" }],
  creator: "Datanvala",
  publisher: "Datanvala",

  alternates: {
    canonical: "https://datanvala.com",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://datanvala.com",
    siteName: "Datanvala",
    title: "Datanvala – Neem & Karanj Datun | Datan Vala Bhavnagar Gujarat",
    description:
      "Datanvala – Bhavnagar Gujarat ka sabse bharosemand datan vala. Shudh neem datun aur karanj datun ghar baithe mangwao. Natural toothbrush, strong teeth, healthy gums.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Datanvala – Neem aur Karanj Datun, Bhavnagar Gujarat",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Datanvala – Neem & Karanj Datun | Datan Vala Bhavnagar Gujarat",
    description:
      "Bhavnagar Gujarat ka sabse bharosemand datan vala. Shudh neem datun aur karanj datun ghar baithe mangwao.",
    images: ["/og-image.png"],
  },

  category: "health",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Datanvala",
  alternateName: ["Datan Vala", "Datanvala Bhavnagar", "Datan Vala Bhavnagar"],
  url: "https://datanvala.com",
  logo: "https://datanvala.com/datun_sticks.png",
  description:
    "Datanvala is a Bhavnagar, Gujarat based natural datun (datan) brand offering handpicked neem datun and karanj datun for stronger teeth and healthier gums.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bhavnagar",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  sameAs: ["https://datanvala.com"],
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Datanvala",
  alternateName: ["Datan Vala Bhavnagar", "Datanvala Gujarat"],
  description:
    "Bhavnagar Gujarat ka sabse bharosemand datan vala. Shudh neem datun aur karanj datun ghar baithe mangwao. Natural, ayurvedic, organic datun online India.",
  url: "https://datanvala.com",
  telephone: "+919427764306",
  email: "parthmk85@gmail.com",
  image: "https://datanvala.com/datun_sticks.png",
  priceRange: "₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "2067B, Street No-8, Akshardham-2, Kaliyabid",
    addressLocality: "Bhavnagar",
    addressRegion: "Gujarat",
    postalCode: "364001",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 21.7645,
    longitude: 72.1519,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday",
    ],
    opens: "06:00",
    closes: "22:00",
  },
  areaServed: [
    { "@type": "City", name: "Bhavnagar" },
    { "@type": "City", name: "Ahmedabad" },
    { "@type": "City", name: "Surat" },
    { "@type": "City", name: "Vadodara" },
    { "@type": "City", name: "Rajkot" },
    { "@type": "City", name: "Gandhinagar" },
    { "@type": "City", name: "Junagadh" },
    { "@type": "City", name: "Anand" },
    { "@type": "City", name: "Jamnagar" },
    { "@type": "City", name: "Mehsana" },
    { "@type": "City", name: "Morbi" },
    { "@type": "City", name: "Amreli" },
    { "@type": "City", name: "Botad" },
    { "@type": "State", name: "Gujarat" },
    { "@type": "Country", name: "India" },
  ],
  hasMap: "https://maps.google.com/?q=2067B+Street+No-8+Akshardham-2+Kaliyabid+Bhavnagar+Gujarat+364001",
  sameAs: [
    "https://datanvala.com",
  ],
  keywords:
    "datanvala, datan vala, datun, neem datun, karanj datun, bhavnagar, gujarat, ahmedabad, surat, vadodara, rajkot",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Datanvala",
  alternateName: "Datan Vala",
  url: "https://datanvala.com",
  description:
    "Datanvala – Bhavnagar Gujarat ka sabse bharosemand datan vala. Shudh neem datun aur karanj datun online order karo.",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://datanvala.com/shop?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

const productListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Datanvala Products – Neem & Karanj Datun",
  description: "Handpicked neem datun and karanj datun from Bhavnagar Gujarat",
  url: "https://datanvala.com/shop",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Product",
        name: "Premium Neem Datun",
        description:
          "Shudh neem ki datan – natural antibacterial toothbrush for stronger teeth and healthier gums. Handpicked from Bhavnagar Gujarat.",
        brand: { "@type": "Brand", name: "Datanvala" },
        category: "Natural Oral Care",
        keywords: "neem datun, neem datan, neem toothbrush, natural datun, organic datun",
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          priceCurrency: "INR",
          seller: { "@type": "Organization", name: "Datanvala" },
        },
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Product",
        name: "Premium Karanj Datun",
        description:
          "Shudh karanj ki datan – natural toothbrush for deep cleaning and cavity protection. Sourced from Gujarat.",
        brand: { "@type": "Brand", name: "Datanvala" },
        category: "Natural Oral Care",
        keywords: "karanj datun, karanj datan, karanj toothbrush, natural datun gujarat",
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          priceCurrency: "INR",
          seller: { "@type": "Organization", name: "Datanvala" },
        },
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <head>
        <meta name="geo.region" content="IN-GJ" />
        <meta name="geo.placename" content="Bhavnagar, Gujarat, India" />
        <meta name="geo.position" content="21.7645;72.1519" />
        <meta name="ICBM" content="21.7645, 72.1519" />
        <meta name="language" content="en-IN" />
        <meta name="revisit-after" content="7 days" />
        <meta name="rating" content="general" />
        <link rel="canonical" href="https://datanvala.com" />
      </head>
      <body className="min-h-full">
        {children}
        <Script
          id="schema-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Script
          id="schema-local-business"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <Script
          id="schema-website"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Script
          id="schema-products"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productListSchema) }}
        />
      </body>
    </html>
  );
}
