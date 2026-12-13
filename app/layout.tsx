import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { CursorFollower } from "@/components/layout/CursorFollower";
import { COMPANY } from "@/data/company";
import { constructMetadata } from "@/lib/seo/metadata";
import { getOrganizationSchema, getWebsiteSchema } from "@/lib/seo/schema";

export const metadata: Metadata = {
  ...constructMetadata({
    title: "IraSoft Technologies | Odoo ERP, Resort PMS & Custom Software",
    description:
      "IraSoft Technologies builds customized software, in-house Odoo ERP & warranty systems, resort suite PMS, infrastructure software & AI automation. Book a consultation.",
    path: "/",
    ogImage: "/images/hero/1.jpg",
    ogAlt: "IraSoft Technologies — Customized Software, In-House Odoo ERP & Resort Suite PMS",
    keywords: [
      "IraSoft Technologies",
      "IraSoft Tech",
      "IraSoft",
      "irasofttech.in",
      "Customized Software",
      "Customized Softwares",
      "Inhouse ERP",
      "Resort Software",
      "Resort Suite Software",
      "Resort Suite PMS",
      "ERP Integrated Warranty Solution India",
      "Infrastructure Software Solutions",
      "Industry-Specific Software Solutions",
      "IT Services ERP India",
    ],
  }),
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  },
};

export const viewport: Viewport = {
  themeColor: "#142B4A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = getOrganizationSchema();
  const websiteSchema = getWebsiteSchema();

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/images/logo-bg.png" type="image/png" />
        <link rel="apple-touch-icon" href="/images/logo-bg.png" />
        <meta name="apple-mobile-web-app-title" content="IraSoft Technologies" />
        {/* Google Site Name & Organization JSON-LD Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* WebSite JSON-LD Schema with SearchAction */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-transparent text-brand-text antialiased relative">
        <AmbientBackground />
        <CursorFollower />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
