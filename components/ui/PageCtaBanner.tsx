import React from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { COMPANY } from "@/data/company";
import { ArrowRight, MessageSquare, Phone } from "lucide-react";

interface PageCtaBannerProps {
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
}

/**
 * Shared high-conversion lead banner offering Consultation, WhatsApp, and direct call CTAs.
 */
export function PageCtaBanner({
  title,
  description,
  ctaLabel = "Request a Free Consultation",
  ctaHref = "/contact",
}: PageCtaBannerProps) {
  return (
    <section className="py-16 bg-brand-navy text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern-dark pointer-events-none" />
      <Container className="relative z-10 text-center">
        <div className="max-w-2xl mx-auto space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">{title}</h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {description}
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
            <Button href={ctaHref} variant="teal" size="lg" className="group">
              <span>{ctaLabel}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              href={COMPANY.phone.whatsappUrl}
              variant="outline"
              size="lg"
              isExternal
              className="bg-transparent text-white border-slate-600 hover:bg-slate-800 hover:text-white"
            >
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>Chat on WhatsApp</span>
            </Button>
          </div>
          <p className="text-xs text-slate-400 pt-1">
            Prefer calling?{" "}
            <a
              href={`tel:${COMPANY.phone.raw}`}
              className="text-teal-300 hover:underline font-medium inline-flex items-center gap-1"
            >
              <Phone className="w-3 h-3" />
              <span>{COMPANY.phone.display}</span>
            </a>{" "}
            <span className="text-slate-600">/</span>{" "}
            <a
              href={`tel:${COMPANY.phone.secondary.raw}`}
              className="text-slate-300 hover:text-white hover:underline font-medium"
            >
              {COMPANY.phone.secondary.display}
            </a>
          </p>
        </div>
      </Container>
    </section>
  );
}
