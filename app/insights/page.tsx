import React, { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { InsightsList } from "@/components/insights/InsightsList";
import { PageCtaBanner } from "@/components/ui/PageCtaBanner";
import { ARTICLES } from "@/data/insights";
import { constructMetadata } from "@/lib/seo/metadata";
import { getCollectionPageSchema } from "@/lib/seo/schema";

export const metadata = constructMetadata({
  title: "ERP, Hospitality & AI Insights | IraSoft Technologies",
  description:
    "Practical guides on Odoo ERP migration, hotel management software features, custom software vs SaaS ROI, AI automation, and high-converting business websites.",
  path: "/insights",
  keywords: [
    "Odoo ERP Implementation Guide",
    "Hotel Management System Guide",
    "Custom Software vs SaaS ROI",
    "AI Business Automation Insights",
  ],
});

export default function InsightsPage() {
  const collectionSchema = getCollectionPageSchema({
    name: "IraSoft Technologies Insights & Guides",
    description:
      "Strategic technology guides covering Odoo ERP, hospitality PMS, custom software engineering, AI automation, and web performance.",
    url: "/insights",
    items: ARTICLES.map((article) => ({
      name: article.title,
      description: article.summary,
      url: `/insights/${article.slug}`,
    })),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <Breadcrumbs items={[{ label: "Insights" }]} currentPath="/insights" />

      <section className="py-16 sm:py-20 bg-transparent border-b border-slate-200/60">
        <Container className="text-center">
          <Badge variant="teal">Knowledge & Practical Advice</Badge>
          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-navy max-w-3xl mx-auto">
            Technology Insights for Business Growth
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Straightforward guides and strategic perspectives to help business leaders make confident technology decisions.
          </p>
        </Container>
      </section>

      <section className="py-20 bg-white/40">
        <Container>
          <Suspense
            fallback={
              <div className="py-12 text-center text-sm text-slate-500">
                Loading insights...
              </div>
            }
          >
            <InsightsList />
          </Suspense>
        </Container>
      </section>

      <PageCtaBanner
        title="Turn These Strategies Into Working Software"
        description="Whether you are planning an Odoo ERP rollout, hotel PMS upgrade, or AI workflow, our consultants are ready to help."
      />
    </>
  );
}

