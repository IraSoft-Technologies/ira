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
    title: "IraSoft Technologies | Odoo ERP, Hotel PMS & Custom Software",
    description:
      "IraSoft Technologies builds Odoo ERP systems, hotel & resort PMS software, custom applications, AI automation & fast websites. Request a project consultation.",
    path: "/",
    ogImage: "/images/hero/1.jpg",
    ogAlt: "IraSoft Technologies — Odoo ERP, Hotel PMS, Custom Software & AI Automation",
    keywords: [
      "IraSoft Technologies",
      "IraSoft Tech",
      "Ira Soft Technologies",
      "IraSoft",
      "irasofttech.in",
      "Odoo ERP Development Company India",
      "Hotel Management Software India",
      "Hotel PMS Software Solutions",
      "Resort Management Software",
      "Custom Software Development Company",
      "AI Automation Services India",
      "Next.js Website Development Company",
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
