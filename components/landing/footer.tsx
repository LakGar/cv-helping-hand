import { Mail, MessageCircleMore, Users } from "lucide-react";

import { SiteLogo } from "@/components/landing/site-logo";

const footerLinks = [
  { href: "#about", label: "About" },
  { href: "#mission", label: "Mission" },
  { href: "#impact", label: "Impact" },
  { href: "#join", label: "Join" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="mt-10 bg-[#16335e] px-3 py-10 text-[var(--cv-off-white)]">
      <div className="page-shell grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <SiteLogo tone="light" />
          <p className="mt-5 max-w-2xl font-inter text-base leading-7 text-white/74">
            Central Valley Helping Hands is a warm, local movement built on
            compassion, unity, and neighbors helping neighbors throughout
            Manteca and the surrounding Central Valley.
          </p>
          <p className="mt-5 font-heading text-2xl leading-tight text-[var(--cv-off-white)]">
            “Helping hands are better than praying lips.”
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="font-inter text-sm font-semibold tracking-[0.24em] text-white/62">
              SITE LINKS
            </p>
            <div className="mt-4 flex flex-col gap-3">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-inter text-base text-white/78 transition-colors hover:text-[var(--cv-light-green)]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="font-inter text-sm font-semibold tracking-[0.24em] text-white/62">
              CONNECT
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href="#contact"
                aria-label="Instagram placeholder"
                className="inline-flex size-11 items-center justify-center rounded-full border border-white/12 bg-white/8 text-white/82 transition-colors hover:text-[var(--cv-light-green)]"
              >
                <MessageCircleMore className="size-4" />
              </a>
              <a
                href="#contact"
                aria-label="Facebook placeholder"
                className="inline-flex size-11 items-center justify-center rounded-full border border-white/12 bg-white/8 text-white/82 transition-colors hover:text-[var(--cv-light-green)]"
              >
                <Users className="size-4" />
              </a>
              <a
                href="#contact"
                aria-label="Email placeholder"
                className="inline-flex size-11 items-center justify-center rounded-full border border-white/12 bg-white/8 text-white/82 transition-colors hover:text-[var(--cv-light-green)]"
              >
                <Mail className="size-4" />
              </a>
            </div>
            <p className="mt-6 font-inter text-sm text-white/62">
              Copyright {new Date().getFullYear()} Central Valley Helping Hands.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
