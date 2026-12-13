import React from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { PortfolioList } from "@/components/portfolio/PortfolioList";
import { PageCtaBanner } from "@/components/ui/PageCtaBanner";
import { PROJECTS } from "@/data/portfolio";
import { constructMetadata } from "@/lib/seo/metadata";
import { getCollectionPageSchema } from "@/lib/seo/schema";

export const metadata = constructMetadata({
  title: "Project Portfolio & Case Studies | IraSoft Technologies",
  description:
    "Explore live Odoo ERP payroll suites, luxury hotel & resort PMS platforms, resort booking engines, and AI automation architectures built by IraSoft Technologies.",
  path: "/portfolio",
  ogImage: "/images/projects/hotel-calendar-matrix.jpg",
  keywords: [
    "IraSoft Technologies Portfolio",
    "Hotel PMS Case Study India",
    "Odoo ERP Payroll Case Study",
    "Resort Booking Engine Next.js",
  ],
});

export default function PortfolioPage() {
  const collectionSchema = getCollectionPageSchema({
    name: "IraSoft Technologies Project Portfolio",
    description:
      "Verified production deployments and engineering blueprints across hospitality PMS, Odoo ERP, custom portals, AI automation, and web platforms.",
    url: "/portfolio",
    items: PROJECTS.map((proj) => ({
      name: proj.title,
      description: proj.shortDescription,
      url: `/portfolio/${proj.slug}`,
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <Breadcrumbs items={[{ label: "Portfolio" }]} currentPath="/portfolio" />

      <section className="py-16 sm:py-20 bg-transparent border-b border-slate-200/60">
        <Container className="text-center">
          <Badge variant="teal">Proven Engineering</Badge>
          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-navy max-w-3xl mx-auto">
            Ideas We Turn Into Digital Solutions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Discover our technical architectures, implementation frameworks, and digital systems built for business scalability.
          </p>
        </Container>
      </section>

      <section className="py-20 bg-white/40">
        <Container>
          <PortfolioList />
        </Container>
      </section>

      <PageCtaBanner
        title="Planning a Similar Software or ERP Deployment?"
        description="Speak with our engineering team to review live system capabilities and scope a solution for your business."
      />
    </>
  );
}

