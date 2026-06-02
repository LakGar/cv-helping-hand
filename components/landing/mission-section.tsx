"use client";

import { HandHeart, Heart, Users } from "lucide-react";

import { FeatureCard } from "@/components/landing/feature-card";
import { SafeImage } from "@/components/landing/safe-image";
import { SectionBadge } from "@/components/landing/section-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const missionCards = [
  {
    icon: Heart,
    title: "Kindness",
    description:
      "Small acts of care can bring real relief to people who need support.",
    accentClassName: "bg-[var(--cv-orange)] text-[var(--cv-off-white)]",
  },
  {
    icon: HandHeart,
    title: "Compassion",
    description: "We lead with empathy and serve every person with dignity.",
    accentClassName: "bg-[var(--cv-blue)] text-[var(--cv-off-white)]",
  },
  {
    icon: Users,
    title: "Unity",
    description:
      "We bring neighbors together across backgrounds to support one shared community.",
    accentClassName: "bg-[var(--cv-green)] text-[var(--cv-off-white)]",
  },
];

export function MissionSection() {
  return (
    <section
      id="mission"
      className="section-space"
      aria-labelledby="mission-title"
    >
      <div className="page-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col justify-between gap-6">
          <div>
            <SectionBadge className="mb-5">Our Mission</SectionBadge>
            <h2
              id="mission-title"
              className="max-w-[10ch] font-heading text-[clamp(2.6rem,5vw,4.4rem)] leading-[0.95] tracking-[-0.04em]"
            >
              Helping Hands, Stronger Communities
            </h2>
            <p className="mt-5 max-w-xl font-inter text-lg leading-8 text-[var(--cv-muted)]">
              We believe service should have no barriers. No religion, no race,
              no differences — just people showing up for people.
            </p>
          </div>

          <Card className="overflow-hidden border-0 bg-[var(--cv-blue)] py-0 text-[var(--cv-off-white)] shadow-soft h-fit">
            <div className="relative min-h-72">
              <SafeImage
                src="https://plus.unsplash.com/premium_photo-1683121334505-907a00cf904c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dm9sdW50ZWVyfGVufDB8fDB8fHww"
                alt="Neighbor offering help and encouragement to a family at their doorstep"
                width={445}
                height={340}
                className="absolute inset-0 h-full w-full object-cover"
                fallback={
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,#20467b_0%,#41601a_100%)]" />
                }
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.08)_0%,rgba(5,5,5,0.68)_100%)]" />
              <CardHeader className="relative justify-end pt-24">
                <CardTitle className="font-heading text-[2rem] leading-none">
                  Everyone is welcome.
                </CardTitle>
              </CardHeader>
              <CardContent className="relative pb-6 font-inter text-base leading-7 text-white/88">
                Central Valley Helping Hands exists for neighbors, families, and
                individuals who need practical support, encouragement, and a
                community that shows up.
              </CardContent>
            </div>
          </Card>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {missionCards.map((card, index) => (
            <div
              key={card.title}
              className={index === 1 ? "md:translate-y-6" : ""}
            >
              <FeatureCard {...card} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
