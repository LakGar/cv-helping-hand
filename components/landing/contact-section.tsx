"use client";

import { FormEvent, useState } from "react";
import { Mail, MapPin, MessageCircleHeart } from "lucide-react";

import { SafeImage } from "@/components/landing/safe-image";
import { SectionBadge } from "@/components/landing/section-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="section-space"
      aria-labelledby="contact-title"
    >
      <div className="page-shell">
        <div className="mb-8 max-w-3xl">
          <SectionBadge className="mb-5">Contact</SectionBadge>
          <h2
            id="contact-title"
            className="font-heading text-[clamp(2.6rem,4vw,4.2rem)] leading-[0.95] tracking-[-0.04em]"
          >
            Let&apos;s Keep Showing Up For Our Community
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <div>
            <Card className="relative overflow-hidden border-0 bg-[var(--cv-blue)] py-0 text-[var(--cv-off-white)] shadow-soft">
              <div className="absolute inset-0 bg-contour-lime opacity-30" />
              <CardHeader className="relative gap-4 pb-2 pt-8">
                <CardTitle className="font-heading text-[2.2rem] leading-[0.98]">
                  Reach Out to Us
                </CardTitle>
                <p className="max-w-lg font-inter text-base leading-7 text-white/78">
                  Have a question, idea, or someone who needs help? Reach out
                  and we&apos;ll connect with you.
                </p>
              </CardHeader>
              <CardContent className="relative pb-8">
                <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="full-name">Full Name</FieldLabel>
                      <FieldContent>
                        <Input
                          id="full-name"
                          name="fullName"
                          placeholder="Your name"
                          className="h-12 rounded-2xl border-white/20 bg-white/8 px-4 text-[var(--cv-off-white)] placeholder:text-white/55 focus-visible:border-white/45 focus-visible:ring-white/15"
                          required
                        />
                      </FieldContent>
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="email">Email</FieldLabel>
                      <FieldContent>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          className="h-12 rounded-2xl border-white/20 bg-white/8 px-4 text-[var(--cv-off-white)] placeholder:text-white/55 focus-visible:border-white/45 focus-visible:ring-white/15"
                          required
                        />
                      </FieldContent>
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="message">Message</FieldLabel>
                      <FieldContent>
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="How can we help?"
                          className="min-h-36 rounded-[1.4rem] border-white/20 bg-white/8 px-4 py-3 text-[var(--cv-off-white)] placeholder:text-white/55 focus-visible:border-white/45 focus-visible:ring-white/15"
                          required
                        />
                        <FieldDescription className="text-white/62">
                          This demo form stores no personal data and simply
                          confirms your message locally.
                        </FieldDescription>
                      </FieldContent>
                    </Field>
                  </FieldGroup>

                  <div className="flex flex-col items-start gap-3">
                    <Button
                      type="submit"
                      className="rounded-full bg-[var(--cv-off-white)] px-6 font-inter font-semibold text-[var(--cv-green)] transition-transform hover:-translate-y-0.5"
                      size="lg"
                    >
                      Send a Message
                    </Button>
                    {submitted ? (
                      <p className="font-inter text-sm text-[var(--cv-light-green)]">
                        Message sent. We&apos;ll keep showing up for our
                        community.
                      </p>
                    ) : null}
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card className="h-full border-0 bg-white py-0 shadow-soft">
              <CardContent className="grid h-full gap-6 p-4 md:p-5 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,#f7f8ef_0%,#edf2d7_100%)]">
                  <SafeImage
                    src="https://plus.unsplash.com/premium_photo-1658506887648-9269a6a68591?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fG5laWdoYm91cnxlbnwwfHwwfHx8MA%3D%3D"
                    alt="Two neighbors walking together outside in a calm local community setting"
                    width={435}
                    height={540}
                    className="h-full w-full object-cover"
                    fallback={
                      <div className="flex h-full min-h-72 items-end bg-[linear-gradient(180deg,#f7f8ef_0%,#edf2d7_100%)] p-6">
                        <p className="max-w-[8ch] font-heading text-4xl leading-[0.95] text-[var(--cv-green)]">
                          Local support, shared compassion.
                        </p>
                      </div>
                    }
                  />
                </div>
                <div className="flex flex-col justify-center gap-5 px-1 py-5">
                  <p className="max-w-[10ch] font-heading text-[2rem] leading-[1.02] text-[var(--cv-black)]">
                    Warm, local, and ready to help.
                  </p>
                  <p className="font-inter text-base leading-7 text-[var(--cv-muted)]">
                    Based in Manteca, Central Valley Helping Hands serves
                    neighbors across San Joaquin County with practical support,
                    shared compassion, and community-centered care.
                  </p>
                  <div className="flex flex-col gap-3 font-inter text-sm text-[var(--cv-black)]">
                    <div className="inline-flex items-center gap-3 rounded-2xl border border-black/8 px-4 py-3">
                      <MapPin className="size-4 text-[var(--cv-blue)]" />
                      Manteca, Lathrop, Stockton, Tracy, Ripon, and Modesto
                    </div>
                    <div className="inline-flex items-center gap-3 rounded-2xl border border-black/8 px-4 py-3">
                      <MessageCircleHeart className="size-4 text-[var(--cv-orange)]" />
                      Humanity-first volunteer support for local families
                    </div>
                    <div className="inline-flex items-center gap-3 rounded-2xl border border-black/8 px-4 py-3">
                      <Mail className="size-4 text-[var(--cv-green)]" />
                      Friendly outreach, ideas, requests, and community needs
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
