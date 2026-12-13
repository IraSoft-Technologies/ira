import { Metadata } from "next";
import { COMPANY } from "@/data/company";

interface PageSeoProps {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  ogImage?: string;
  ogAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
  section?: string;
  includeDefaultKeywords?: boolean;
  noIndex?: boolean;
}

const BRAND_KEYWORDS = [
  "IraSoft Technologies",
  "IraSoft Tech",
  "Ira Soft Technologies",
  "IraSoft",
  "irasofttech.in",
];

const CORE_SERVICE_KEYWORDS = [
  "Odoo ERP Development Company India",
  "Inhouse ERP",
  "In-House ERP Systems",
  "ERP Integrated Warranty Solution India",
  "IT Services ERP India",
  "Hotel Management Software India",
  "Resort Software",
  "Resort Suite Software",
  "Resort Suite PMS",
  "Customized Software",
  "Customized Softwares",
  "Industry-Specific Software Solutions",
  "Infrastructure Software Solutions",
  "AI Automation Services",
  "Next.js Development Company",
  "Digital Marketing & Meta Ads Services",
];

/**
 * Builds consistent Next.js Metadata including canonical URLs, OpenGraph, Twitter cards,
 * and focused keywords for search engines and social previews.
 */
export function constructMetadata({
  title,
  description,
  path = "",
  keywords = [],
  ogImage = "/images/logo_with_name_bg.png",
  ogAlt,
  type = "website",
  publishedTime,
  authors,
  section,
  includeDefaultKeywords = true,
  noIndex = false,
}: PageSeoProps): Metadata {
  const normalizedPath =
    !path || path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  const url = `${COMPANY.websiteUrl}${normalizedPath}`;
  const fullTitle = title.includes(COMPANY.name)
    ? title
    : `${title} | ${COMPANY.name}`;
  const imageAlt = ogAlt || `${fullTitle} - ${COMPANY.tagline}`;

  const defaultPool =
    keywords.length > 0
      ? BRAND_KEYWORDS
      : includeDefaultKeywords
        ? [...BRAND_KEYWORDS, ...CORE_SERVICE_KEYWORDS]
        : BRAND_KEYWORDS;

  const allKeywords = Array.from(
    new Set([
      ...keywords,
      ...(includeDefaultKeywords ? defaultPool : BRAND_KEYWORDS),
    ])
  );

  const openGraphBase = {
    title: fullTitle,
    description,
    url,
    siteName: COMPANY.name,
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: imageAlt,
      },
    ],
    locale: "en_IN",
  };

  return {
    title: fullTitle,
    description,
    keywords: allKeywords,
    metadataBase: new URL(COMPANY.websiteUrl),
    alternates: {
      canonical: url,
    },
    applicationName: COMPANY.name,
    category: "technology",
    authors: [{ name: COMPANY.name, url: COMPANY.websiteUrl }],
    creator: COMPANY.name,
    publisher: COMPANY.name,
    formatDetection: {
      email: true,
      address: true,
      telephone: true,
    },
    openGraph:
      type === "article"
        ? {
            ...openGraphBase,
            type: "article",
            publishedTime,
            authors: authors || [COMPANY.name],
            section,
          }
        : {
            ...openGraphBase,
            type: "website",
          },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
    robots: noIndex
      ? {
          index: false,
          follow: true,
        }
      : {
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
  };
}
