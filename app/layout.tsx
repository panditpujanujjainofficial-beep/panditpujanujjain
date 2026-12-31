import type { Metadata } from "next";
import { siteData } from "./data/data";
import { contactLocation } from "./data/location";
import "./globals.css";
import "./pujan.css";
import "./blog.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.panditpujanujjain.com"),
  verification: {
    google: ["f0FES9JZkyPdqxwe3jcmcXfbeOiPn2YLYS9hwXhKfQQ"],
  },
  title: `पंडित पूजन उज्जैन | ${siteData.name} | Acharya Raghav Guru Ji - Kalsarp Dosh Pujan Ujjain`,
  description:
    "15 वर्षों से उज्जैन में M.A. ज्योतिष आचार्य राघव गुरु जी द्वारा कालसर्प पूजन, मंगल पूजा, बगलामुखी हवन, शनि शांति, पितृ पूजन एवं वैदिक अनुष्ठान। संपर्क: +91 62608 52654।",
  keywords: [
    "panditpujanujjain",
    "panditpujanujjain.com",
    "pandit pujan ujjain",
    // Primary Hindi Keywords
    "उज्जैन में पंडित",
    "उज्जैन के प्रसिद्ध पंडित",
    "सर्वश्रेष्ठ पंडित उज्जैन",
    "कालसर्प दोष निवारण उज्जैन",
    "कालसर्प पूजा उज्जैन",
    "मंगल दोष शांति उज्जैन",
    "मंगलनाथ भात पूजा उज्जैन",
    "भात पूजा उज्जैन",
    "अंगारेश्वर महादेव पूजा",
    "महामृत्युंजय जाप उज्जैन",
    "बगलामुखी हवन उज्जैन",
    "रुद्राभिषेक उज्जैन",
    "पितृ दोष पूजा उज्जैन",
    "नवग्रह शांति पूजा उज्जैन",
    "शनि शांति पूजा उज्जैन",
    "अर्क कुंभ विवाह उज्जैन",
    "गुरु चांडाल दोष शांति",
    "अंगारक दोष शांति उज्जैन",
    "विष दोष शांति",
    "शापित दोष शांति",
    "मिर्ची हवन उज्जैन",
    "ज्योतिष परामर्श उज्जैन",
    "जन्म कुंडली विश्लेषण उज्जैन",
    "आचार्य राघव गुरु जी",
    "पंडित राघव गुरु जी",
    "वैदिक पूजन उज्जैन",
    // Primary English / Hinglish Keywords
    "pandit pujan ujjain",
    "panditpujanujjain",
    "pandit in ujjain",
    "best pandit in ujjain",
    "famous pandit in ujjain",
    "top pandit in ujjain",
    "ujjain pandit for puja",
    "kaal sarp dosh puja ujjain",
    "kalsarp puja ujjain",
    "kaalsarp dosh nivaran ujjain",
    "mangal dosh shanti ujjain",
    "mangalnath bhat puja ujjain",
    "bhat puja in ujjain",
    "angareshwar mahadev puja ujjain",
    "mahamrityunjay jaap ujjain",
    "baglamukhi hawan ujjain",
    "rudrabhishek ujjain",
    "pitra dosh nivaran ujjain",
    "navgrah shanti puja ujjain",
    "shani shanti puja ujjain",
    "ark kumbh vivah ujjain",
    "kumbh vivah pandit ujjain",
    "guru chandal dosh puja ujjain",
    "angarak dosh puja ujjain",
    "vedic pandit ujjain",
    "astrologer in ujjain",
    "jyotish in ujjain",
    "acharya raghav guru ji",
    "pandit raghav guru ji ujjain",
    "ujjain puja booking",
  ],
  authors: [{ name: "आचार्य राघव गुरु जी" }],
  creator: "आचार्य राघव गुरु जी",
  publisher: "पंडित पूजन उज्जैन - आचार्य राघव गुरु जी",
  formatDetection: {
    telephone: true,
    address: true,
    email: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `पंडित पूजन उज्जैन | ${siteData.name} | Acharya Raghav Guru Ji - Kalsarp Dosh Pujan Ujjain`,
    description:
      "उज्जैन में M.A. ज्योतिष आचार्य राघव गुरु जी द्वारा कालसर्प पूजन, मंगल भात पूजा, बगलामुखी हवन, महामृत्युंजय जप एवं वैदिक अनुष्ठान। संपर्क: +91 62608 52654।",
    url: "/",
    locale: "hi_IN",
    type: "website",
    siteName: "पंडित पूजन उज्जैन - आचार्य राघव गुरु जी",
    images: [
      { url: "/panditJi.jpeg", width: 1200, height: 1500, alt: siteData.name },
    ],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "पंडित पूजन उज्जैन - आचार्य राघव गुरु जी",
  alternateName: [
    contactLocation.name,
    "Acharya Raghav Guru Ji",
    "Pandit Pujan Ujjain",
    "panditpujanujjain",
    "panditpujanujjain.com",
  ],
  image: "https://www.panditpujanujjain.com/panditJi.jpeg",
  url: "https://www.panditpujanujjain.com",
  telephone: "+91-62608-52654",
  priceRange: "₹₹",
  sameAs: [contactLocation.mapsUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Angareshwar Mahadev Mandir",
    addressLocality: "Ujjain",
    addressRegion: "Madhya Pradesh",
    postalCode: "456006",
    addressCountry: "IN",
  },
  areaServed: "Ujjain",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Pandit Pujan Ujjain",
  alternateName: ["पंडित पूजन उज्जैन", "panditpujanujjain", "panditpujanujjain.com"],
  url: "https://www.panditpujanujjain.com/",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="hi"
      data-scroll-behavior="smooth"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
