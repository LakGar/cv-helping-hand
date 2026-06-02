"use client";

import { motion } from "framer-motion";
import { ArrowRight, HeartHandshake, MapPin } from "lucide-react";

import { SafeImage } from "@/components/landing/safe-image";
import { SectionBadge } from "@/components/landing/section-badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section
      id="about"
      className="relative isolate min-h-[100svh] overflow-hidden rounded-b-4xl"
      aria-labelledby="hero-heading"
    >
      <SafeImage
        src="https://images.unsplash.com/photo-1524813686514-a57563d77965?q=80&w=3132&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Volunteer helping clean up and care for a local community space"
        width={790}
        height={955}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[66%_30%] md:object-[72%_30%]"
        priority
        fallback={
          <div className="absolute inset-0 -z-20 bg-[linear-gradient(135deg,#1d3b67_0%,#33471d_42%,#6b8b2b_100%)] rounded-b-3xl" />
        }
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,5,5,0.78)_0%,rgba(5,5,5,0.54)_38%,rgba(5,5,5,0.18)_100%)]" />

      <div className="page-shell flex min-h-[100vh] items-center py-18 pb-22 pt-36 md:pt-40 lg:pb-26 lg:pt-44">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative z-10 max-w-3xl"
        >
          {/* <SectionBadge invert className="mb-6">
            Humanity Above All
          </SectionBadge> */}
          <h1
            id="hero-heading"
            className="max-w-[9ch] font-heading text-[clamp(3.4rem,6.5vw,5.8rem)] leading-[0.93] tracking-[-0.05em] text-white md:max-w-[13ch]"
          >
            Connecting People.
            <br className="hidden md:block" />
            <span className="md:hidden"> </span>
            Building Community.
            <br className="hidden md:block" />
            <span className="md:hidden"> </span>
            <span className="text-[var(--cv-light-green)]">
              Serving Humanity.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-balance font-inter text-lg leading-8 text-white/82 md:text-xl">
            Central Valley Helping Hands is a Manteca-based movement of
            neighbors helping neighbors through kindness, compassion, and unity.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#join"
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-full bg-white px-6 font-inter font-semibold text-[var(--cv-black)] shadow-[0_14px_32px_rgb(5_5_5_/_0.22)] transition-transform hover:-translate-y-0.5",
              )}
            >
              Join Our Community
              <ArrowRight data-icon="inline-end" />
            </a>
            <a
              href="#mission"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "rounded-full border-white/24 bg-white/8 px-6 font-inter font-semibold text-white backdrop-blur-sm transition-transform hover:-translate-y-0.5 hover:bg-white/12",
              )}
            >
              Learn More
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4 font-inter text-sm text-white/80">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/8 px-4 py-2 backdrop-blur-sm">
              <MapPin className="size-4 text-[var(--cv-light-green)]" />
              Manteca, San Joaquin County, Central Valley
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/8 px-4 py-2 backdrop-blur-sm">
              <HeartHandshake className="size-4 text-[var(--cv-orange)]" />
              Neighbors helping neighbors
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
