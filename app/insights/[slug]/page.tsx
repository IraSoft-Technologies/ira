import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ARTICLES, getArticleBySlug } from "@/data/insights";
import { constructMetadata } from "@/lib/seo/metadata";
import { getArticleSchema, toIsoDate } from "@/lib/seo/schema";
import { Calendar, Clock, User, ArrowLeft, ArrowRight, CheckCircle2, Bookmark, MessageSquare } from "lucide-react";
import { COMPANY } from "@/data/company";

interface ArticlePageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return ARTICLES.map((a) => ({
    slug: a.slug,
  }));
}

const CATEGORY_SERVICE_CTA: Record<string, { label: string; href: string }> = {
  "odoo-erp": { label: "Odoo ERP Development & Customization", href: "/services/odoo-erp" },
  "hotel-management": { label: "Hotel & Resort Management Software (PMS)", href: "/services/hotel-management" },
  "custom-software": { label: "Custom Software Development", href: "/services/custom-software" },
  "ai-automation": { label: "AI & Intelligent Automation", href: "/services/ai-automation" },
  "web-development": { label: "Professional Website Development", href: "/services/web-development" },
  "digital-transformation": { label: "Explore All Technology Services", href: "/services" },
};

export async function generateMetadata({ params }: ArticlePageProps) {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};

  return constructMetadata({
    title: `${article.title} | ${COMPANY.name}`,
    description: article.summary,
    path: `/insights/${article.slug}`,
    type: "article",
    publishedTime: toIsoDate(article.publishedDate),
    authors: [article.author.name],
    section: article.categoryLabel,
    keywords: [article.categoryLabel, ...article.relatedTopics],
  });
}

export default function ArticleDetailPage({ params }: ArticlePageProps) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = ARTICLES.filter((a) => a.id !== article.id).slice(0, 2);
  const serviceCta = CATEGORY_SERVICE_CTA[article.category];
  const articleSchema = getArticleSchema({
    title: article.title,
    description: article.summary,
    url: `/insights/${article.slug}`,
    publishedDate: article.publishedDate,
    authorName: article.author.name,
    section: article.categoryLabel,
    keywords: [article.categoryLabel, ...article.relatedTopics],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Breadcrumbs
        items={[
          { label: "Insights", href: "/insights" },
          { label: article.title },
        ]}
        currentPath={`/insights/${article.slug}`}
      />

      <article className="py-16 sm:py-20 bg-transparent">
        <Container size="narrow">
          <div className="bg-white/95 rounded-2xl border border-slate-200/90 p-6 sm:p-10 shadow-card">
          {/* Header */}
          <div className="space-y-4 border-b border-slate-200 pb-8 mb-10">
            <div className="flex items-center gap-2">
              <Badge variant="teal">{article.categoryLabel}</Badge>
              <span className="text-xs text-slate-500 font-medium">
                • {article.statusBadge}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-navy leading-tight">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-2">
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <User className="w-3.5 h-3.5 text-brand-teal" />
                {article.author.name}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {article.publishedDate}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {article.readingTime}
              </span>
            </div>
          </div>

          {/* Summary Box */}
          <div className="bg-brand-surface rounded-2xl p-6 sm:p-8 border border-slate-200 mb-10 text-slate-700 leading-relaxed font-medium">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-teal block mb-2">
              Executive Summary
            </span>
            <p>{article.summary}</p>
          </div>

          {/* Table of Contents */}
          {article.tableOfContents && (
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 mb-10">
              <h2 className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-3 flex items-center gap-1.5">
                <Bookmark className="w-4 h-4 text-brand-teal" />
                <span>Table of Contents</span>
              </h2>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                {article.tableOfContents.map((item, index) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="text-brand-teal font-semibold">{index + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Main Content Sections */}
          <div className="space-y-10 text-base sm:text-lg text-slate-700 leading-relaxed">
            {article.content.map((sec) => (
              <section key={sec.heading} className="space-y-4">
                <h2 className="text-2xl font-bold text-brand-navy pt-2">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx} className="leading-relaxed">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Key Takeaways */}
          <div className="mt-12 bg-teal-50/60 rounded-2xl p-6 sm:p-8 border border-teal-200">
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-teal-dark mb-4">
              Key Strategic Takeaways
            </h3>
            <ul className="space-y-3">
              {article.keyTakeaways.map((takeaway) => (
                <li
                  key={takeaway}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-slate-800"
                >
                  <CheckCircle2 className="w-5 h-5 text-brand-teal flex-shrink-0 mt-0.5" />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Author Box */}
          <div className="mt-12 p-6 rounded-xl border border-slate-200 bg-brand-surface flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-brand-navy text-white flex items-center justify-center font-bold text-lg">
              IS
            </div>
            <div>
              <div className="font-bold text-sm text-brand-navy">{article.author.name}</div>
              <div className="text-xs text-slate-500">{article.author.role}</div>
            </div>
          </div>

          {/* Contextual Service Conversion Box */}
          <div className="mt-10 p-6 rounded-2xl bg-brand-navy text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-teal-300">
                Put This Into Practice
              </span>
              <h3 className="text-lg font-bold text-white">
                Need help with {article.categoryLabel}?
              </h3>
              <p className="text-xs text-slate-300">
                Speak with our engineering team or chat directly on WhatsApp ({COMPANY.phone.display}).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 flex-shrink-0">
              {serviceCta && (
                <Link
                  href={serviceCta.href}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/15 transition-colors"
                >
                  <span>Explore Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
              <a
                href={COMPANY.phone.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Back & CTA */}
          <div className="mt-8 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-brand-navy"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all insights</span>
            </Link>

            <Button
              href={
                serviceCta
                  ? `/contact?service=${encodeURIComponent(serviceCta.label)}`
                  : "/contact"
              }
              variant="teal"
              size="md"
            >
              <span>Discuss Your Project With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
          </div>
        </Container>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="py-16 bg-white/45 border-t border-slate-200/60">
          <Container size="narrow">
            <h2 className="text-xl font-bold text-brand-navy mb-6">
              More Insights & Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedArticles.map((rel) => (
                <div
                  key={rel.id}
                  className="bg-white p-6 rounded-xl border border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs text-brand-teal font-bold uppercase tracking-wider">
                      {rel.categoryLabel}
                    </span>
                    <h3 className="font-bold text-brand-navy text-base mt-1">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 line-clamp-2">
                      {rel.summary}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <Link
                      href={`/insights/${rel.slug}`}
                      className="text-xs font-bold text-brand-navy hover:text-brand-teal transition-colors"
                    >
                      Read Guide →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}

