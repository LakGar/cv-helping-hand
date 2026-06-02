"use client";

import { SectionBadge } from "@/components/landing/section-badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const steps = [
  {
    number: "01",
    title: "Join the community",
    description:
      "Become part of a local group built on humanity, kindness, and service.",
  },
  {
    number: "02",
    title: "Find ways to help",
    description:
      "Discover opportunities to give time, skills, supplies, or support.",
  },
  {
    number: "03",
    title: "Show up and serve",
    description:
      "Work with neighbors to help families and individuals in need.",
  },
  {
    number: "04",
    title: "Bring smiles to others",
    description:
      "Create real human impact through simple, selfless action.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="section-space" aria-labelledby="how-it-works-title">
      <div className="page-shell">
        <div className="mx-auto max-w-3xl text-center">
          <SectionBadge className="mb-5">How We Serve</SectionBadge>
          <h2
            id="how-it-works-title"
            className="font-heading text-[clamp(2.5rem,4vw,4.1rem)] leading-[0.95] tracking-[-0.04em]"
          >
            How Helping Hands Works
          </h2>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.number} className={index % 2 === 1 ? "lg:translate-y-6" : ""}>
              <Card className="h-full border-0 bg-white py-0 shadow-soft">
                <CardHeader className="pb-4 pt-6">
                  <p className="font-inter text-sm font-semibold tracking-[0.28em] text-[var(--cv-orange)]">
                    {step.number}
                  </p>
                  <CardTitle className="font-heading text-[1.85rem] leading-[1.02]">
                    {step.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pb-6 font-inter text-base leading-7 text-[var(--cv-muted)]">
                  {step.description}
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
