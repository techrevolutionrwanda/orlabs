import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.orlabs.co.rw";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "OrLabs Tech Industries",
  url: "https://www.orlabs.co.rw",
  logo: "https://www.orlabs.co.rw/orlabs-logo-pack/orlabs-logo-horizontal-transparent.png",
  image:
    "https://www.orlabs.co.rw/orlabs-logo-pack/orlabs-logo-horizontal-transparent.png",
  email: "orlabstech@gmail.com",
  telephone: "+250792778698",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kigali",
    addressCountry: "RW",
  },
  sameAs: ["https://www.instagram.com/orlabs_tech_industries/"],
  description:
    "OrLabs Tech Industries is a technology company based in Kigali, Rwanda, offering custom software development, web applications, mobile apps, cloud solutions, and AI and data systems.",
  knowsAbout: [
    "Custom software development",
    "Web applications",
    "Mobile apps",
    "Cloud solutions",
    "AI and data systems",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "OrLabs Tech Industries — Software engineering from Kigali, Rwanda",
  description:
    "OrLabs Tech Industries is a Rwandan software engineering company building custom software, web and mobile apps, cloud and data solutions for organisations across Africa.",
  openGraph: {
    title: "OrLabs Tech Industries — Light, engineered.",
    description:
      "Software that brings light to your business. Custom software, apps, cloud and data solutions from Kigali, Rwanda.",
    images: ["/orlabs-logo-pack/orlabs-logo-horizontal-on-navy.png"],
    type: "website",
  },
  icons: {
    icon: "/orlabs-logo-pack/favicon.svg",
    apple: "/orlabs-logo-pack/orlabs-app-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1F3A",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <GoogleTagManager gtmId="GTM-5LRPZ7DT" />
      </body>
    </html>
  );
}
