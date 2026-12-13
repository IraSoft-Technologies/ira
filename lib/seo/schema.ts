import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import type { JobOpening } from "@/data/careers";

const MONTH_MAP: Record<string, string> = {
  january: "01",
  february: "02",
  march: "03",
  april: "04",
  may: "05",
  june: "06",
  july: "07",
  august: "08",
  september: "09",
  october: "10",
  november: "11",
  december: "12",
};

/**
 * Converts human-readable month/year labels (e.g., "November 2026") to ISO 8601 dates.
 */
export function toIsoDate(dateLabel: string): string {
  const parts = dateLabel.trim().toLowerCase().split(/\s+/);
  if (parts.length === 2 && MONTH_MAP[parts[0]] && /^\d{4}$/.test(parts[1])) {
    return `${parts[1]}-${MONTH_MAP[parts[0]]}-01`;
  }
  return "2026-11-01";
}

function toAbsoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http")) return pathOrUrl;
  if (!pathOrUrl || pathOrUrl === "/") return COMPANY.websiteUrl;
  return `${COMPANY.websiteUrl}${pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`}`;
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${COMPANY.websiteUrl}/#organization`,
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    alternateName: [
      "IraSoft Tech",
      "Ira Soft Technologies",
      "Ira Soft Tech",
      "IraSoft",
      "IraSoftTech",
      "IraSoft Technologies India",
    ],
    url: COMPANY.websiteUrl,
    logo: {
      "@type": "ImageObject",
      "@id": `${COMPANY.websiteUrl}/#logo`,
      url: `${COMPANY.websiteUrl}/images/logo_with_name_bg.png`,
      caption: `${COMPANY.name} - ${COMPANY.tagline}`,
      width: 512,
      height: 512,
    },
    image: `${COMPANY.websiteUrl}/images/logo_with_name_bg.png`,
    slogan: COMPANY.tagline,
    description:
      "IraSoft Technologies is a technology solutions and software engineering company delivering Odoo ERP customization, hotel & resort management software (PMS), custom web applications, AI automation, and digital growth services.",
    email: COMPANY.emails.enquiry,
    telephone: COMPANY.phone.raw,
    areaServed: [
      {
        "@type": "Country",
        name: "India",
      },
      {
        "@type": "AdministrativeArea",
        name: "Andhra Pradesh",
      },
      {
        "@type": "AdministrativeArea",
        name: "Telangana",
      },
    ],
    knowsAbout: [
      "Customized Software Development",
      "Industry-Specific Software Solutions",
      "Odoo ERP Implementation & Customization",
      "In-House ERP Systems",
      "ERP-Integrated Warranty Management India",
      "IT Services & ERP Solutions India",
      "Hotel & Resort Suite PMS Software",
      "Hospitality Front Desk & Reservation Systems",
      "Infrastructure Software Solutions",
      "AI & Intelligent Workflow Automation",
      "Document Extraction & Natural Language Processing",
      "Corporate Website Development (Next.js & React)",
      "Digital Marketing & Meta Ads",
      "Enterprise IT Support & Technology Consulting",
    ],
    sameAs: [
      COMPANY.social.linkedin,
      COMPANY.social.instagram,
      COMPANY.social.youtube,
      COMPANY.social.facebook,
    ].filter(Boolean),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: COMPANY.phone.raw,
        contactType: "sales",
        email: COMPANY.emails.enquiry,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Telugu"],
      },
      {
        "@type": "ContactPoint",
        telephone: COMPANY.phone.secondary.raw,
        contactType: "customer service",
        email: COMPANY.emails.enquiry,
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Telugu"],
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${COMPANY.name} Services`,
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.shortDescription,
          url: `${COMPANY.websiteUrl}/services/${service.slug}`,
        },
      })),
    },
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${COMPANY.websiteUrl}/#website`,
    name: COMPANY.name,
    alternateName: [
      "IraSoft Tech",
      "Ira Soft Technologies",
      "IraSoft",
      "irasofttech.in",
    ],
    url: COMPANY.websiteUrl,
    description: COMPANY.tagline,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${COMPANY.websiteUrl}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${COMPANY.websiteUrl}/insights?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function getServiceSchema({
  name,
  description,
  serviceType,
  url,
}: {
  name: string;
  description: string;
  serviceType: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${COMPANY.websiteUrl}${url}#service`,
    name,
    description,
    serviceType,
    provider: {
      "@type": "Organization",
      "@id": `${COMPANY.websiteUrl}/#organization`,
      name: COMPANY.name,
      url: COMPANY.websiteUrl,
      telephone: COMPANY.phone.raw,
      email: COMPANY.emails.enquiry,
    },
    areaServed: [
      {
        "@type": "Country",
        name: "India",
      },
      {
        "@type": "AdministrativeArea",
        name: "Andhra Pradesh",
      },
      {
        "@type": "AdministrativeArea",
        name: "Telangana",
      },
    ],
    offers: {
      "@type": "Offer",
      url: `${COMPANY.websiteUrl}/contact?service=${encodeURIComponent(name)}`,
      priceCurrency: "INR",
      description: `Request a tailored ${name} consultation and proposal`,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${name} Offerings`,
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name,
          },
        },
      ],
    },
    url: `${COMPANY.websiteUrl}${url}`,
  };
}

export function getFaqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getBreadcrumbSchema(items: { name: string; url?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { item: toAbsoluteUrl(item.url) } : {}),
    })),
  };
}

export function getSoftwareApplicationSchema({
  name,
  description,
  applicationCategory = "BusinessApplication",
  operatingSystem = "Web Browser, Cloud, Mobile",
  url,
  image,
}: {
  name: string;
  description: string;
  applicationCategory?: string;
  operatingSystem?: string;
  url: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${COMPANY.websiteUrl}${url}#software`,
    name,
    description,
    applicationCategory,
    operatingSystem,
    url: `${COMPANY.websiteUrl}${url}`,
    ...(image ? { image: toAbsoluteUrl(image) } : {}),
    author: {
      "@type": "Organization",
      "@id": `${COMPANY.websiteUrl}/#organization`,
      name: COMPANY.name,
    },
    provider: {
      "@type": "Organization",
      "@id": `${COMPANY.websiteUrl}/#organization`,
      name: COMPANY.name,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      description: "Custom quote and tailored software demo upon request",
    },
  };
}

export function getCollectionPageSchema({
  name,
  description,
  url,
  items,
}: {
  name: string;
  description: string;
  url: string;
  items: { name: string; description?: string; url: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${toAbsoluteUrl(url)}#collection`,
    name,
    description,
    url: toAbsoluteUrl(url),
    isPartOf: {
      "@id": `${COMPANY.websiteUrl}/#website`,
    },
    about: {
      "@id": `${COMPANY.websiteUrl}/#organization`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        ...(item.description ? { description: item.description } : {}),
        url: toAbsoluteUrl(item.url),
      })),
    },
  };
}

export function getArticleSchema({
  title,
  description,
  url,
  publishedDate,
  authorName,
  section,
  keywords,
}: {
  title: string;
  description: string;
  url: string;
  publishedDate: string;
  authorName: string;
  section: string;
  keywords: string[];
}) {
  const isoDate = toIsoDate(publishedDate);
  const fullUrl = toAbsoluteUrl(url);

  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${fullUrl}#article`,
    headline: title,
    description,
    datePublished: isoDate,
    dateModified: isoDate,
    inLanguage: "en-IN",
    articleSection: section,
    keywords: keywords.join(", "),
    image: `${COMPANY.websiteUrl}/images/logo_with_name_bg.png`,
    author: {
      "@type": "Organization",
      name: authorName,
      url: COMPANY.websiteUrl,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${COMPANY.websiteUrl}/#organization`,
      name: COMPANY.name,
      logo: {
        "@type": "ImageObject",
        url: `${COMPANY.websiteUrl}/images/logo_with_name_bg.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": fullUrl,
    },
  };
}

export function getProjectSchema({
  title,
  description,
  url,
  image,
  industry,
  keywords,
}: {
  title: string;
  description: string;
  url: string;
  image: string;
  industry: string;
  keywords: string[];
}) {
  const fullUrl = toAbsoluteUrl(url);
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${fullUrl}#project`,
    name: title,
    description,
    url: fullUrl,
    image: toAbsoluteUrl(image),
    about: industry,
    keywords: keywords.join(", "),
    creator: {
      "@id": `${COMPANY.websiteUrl}/#organization`,
    },
    publisher: {
      "@id": `${COMPANY.websiteUrl}/#organization`,
    },
  };
}

export function getAboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${COMPANY.websiteUrl}/about#webpage`,
    name: `About ${COMPANY.name}`,
    url: `${COMPANY.websiteUrl}/about`,
    isPartOf: {
      "@id": `${COMPANY.websiteUrl}/#website`,
    },
    mainEntity: {
      "@id": `${COMPANY.websiteUrl}/#organization`,
    },
  };
}

export function getContactPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${COMPANY.websiteUrl}/contact#webpage`,
    name: `Contact ${COMPANY.name}`,
    url: `${COMPANY.websiteUrl}/contact`,
    isPartOf: {
      "@id": `${COMPANY.websiteUrl}/#website`,
    },
    mainEntity: {
      "@id": `${COMPANY.websiteUrl}/#organization`,
    },
  };
}

const EMPLOYMENT_TYPE_MAP: Record<JobOpening["employmentType"], string> = {
  "Full-Time": "FULL_TIME",
  "Part-Time": "PART_TIME",
  Internship: "INTERN",
  Contract: "CONTRACTOR",
};

export function getJobPostingSchema(job: JobOpening) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    "@id": `${COMPANY.websiteUrl}/careers#${job.id}`,
    title: job.title,
    description: `${job.summary} Responsibilities: ${job.responsibilities.join(" ")} Requirements: ${job.requirements.join(" ")}`,
    datePosted: toIsoDate(job.postedDate),
    employmentType: EMPLOYMENT_TYPE_MAP[job.employmentType] || "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      "@id": `${COMPANY.websiteUrl}/#organization`,
      name: COMPANY.name,
      sameAs: COMPANY.websiteUrl,
      logo: `${COMPANY.websiteUrl}/images/logo_with_name_bg.png`,
    },
    jobLocationType: "TELECOMMUTE",
    applicantLocationRequirements: {
      "@type": "Country",
      name: "India",
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressCountry: "IN",
      },
    },
    skills: job.skills.join(", "),
  };
}
