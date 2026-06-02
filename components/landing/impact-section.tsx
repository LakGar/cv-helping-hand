"use client";

import { SectionBadge } from "@/components/landing/section-badge";
import { StatCard } from "@/components/landing/stat-card";

const stats = [
  { value: "850+", label: "Community Members" },
  { value: "120+", label: "Acts of Service" },
  { value: "50+", label: "Local Families Supported" },
  { value: "100%", label: "Humanity First" },
];

export function ImpactSection() {
  return (
    <section id="impact" className="section-space" aria-labelledby="impact-title">
      <div className="page-shell overflow-hidden rounded-[2.6rem] bg-[var(--cv-green)] text-[var(--cv-off-white)] shadow-soft">
        <div className="bg-contour-lime relative px-6 py-12 md:px-10 lg:px-12 lg:py-14">
          <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <SectionBadge invert className="mb-5">
                Local Service
              </SectionBadge>
              <h2
                id="impact-title"
                className="font-heading text-[clamp(2.6rem,4vw,4.4rem)] leading-[0.95] tracking-[-0.04em]"
              >
                Local Service. Real Impact.
              </h2>
            </div>

            <div className="max-w-3xl font-inter text-lg leading-8 text-white/82">
              Based in Manteca and serving neighbors across the Central Valley,
              Central Valley Helping Hands brings people together to support
              families, individuals, and local communities throughout San
              Joaquin County and nearby cities like Lathrop, Stockton, Tracy,
              Ripon, and Modesto.
            </div>
          </div>

          <div className="relative mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <StatCard {...stat} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
