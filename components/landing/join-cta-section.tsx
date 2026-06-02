"use client";

import { ArrowRight, HeartHandshake } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function JoinCtaSection() {
  return (
    <section id="join" className="section-space" aria-labelledby="join-title">
      <div className="page-shell">
        <div className="relative overflow-hidden rounded-[2.6rem] bg-orange-600 px-6 py-12 text-[var(--cv-off-white)] shadow-soft md:px-10 lg:px-12">
          <div className="absolute inset-0 bg-contour-lime opacity-25" />
          <div className="relative grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="font-inter text-sm font-semibold tracking-[0.26em] text-orange-100">
                JOIN THE MOVEMENT
              </p>
              <h2
                id="join-title"
                className="mt-4 max-w-[12ch] font-heading text-[clamp(2.7rem,4vw,4.6rem)] leading-[0.95] tracking-[-0.04em]"
              >
                Ready to Serve Your Community?
              </h2>
              <p className="mt-5 max-w-2xl font-inter text-lg leading-8 text-white/82">
                Whether you can give time, skills, resources, or support, your
                presence makes a difference.
              </p>
              <a
                href="#contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mt-8 rounded-full bg-[var(--cv-off-white)] px-6 font-inter font-semibold text-[var(--cv-black)] transition-transform hover:-translate-y-0.5",
                )}
              >
                Join Central Valley Helping Hands
                <ArrowRight data-icon="inline-end" />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-[auto_1fr]">
              <div className="inline-flex size-20 items-center justify-center rounded-[2rem] bg-white/10 text-[var(--cv-light-green)] backdrop-blur-sm">
                <HeartHandshake className="size-9" />
              </div>
              <div className="rounded-[2rem] border border-white/10 bg-white/8 p-6 backdrop-blur-sm">
                <p className="font-heading text-[2rem] leading-[1.05] text-[var(--cv-off-white)]">
                  “Helping hands are better than praying lips.”
                </p>
                <p className="mt-4 max-w-xl font-inter text-base leading-7 text-white/76">
                  A local community grows stronger when people step forward with
                  open hearts, practical care, and a willingness to help.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
