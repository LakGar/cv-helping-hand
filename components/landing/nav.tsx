"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";

import { SiteLogo } from "@/components/landing/site-logo";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "#about", label: "About" },
  { href: "#mission", label: "Mission" },
  { href: "#impact", label: "Impact" },
  { href: "#join", label: "Join" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-4">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={cn(
          "page-shell rounded-[2rem] px-4 py-3 transition-all duration-300 md:px-6",
          isScrolled
            ? "border border-white/45 bg-[rgb(250_250_241_/_0.72)] shadow-soft backdrop-blur-xl"
            : "border border-transparent bg-transparent shadow-none",
        )}
      >
        <nav
          className="flex items-center justify-between gap-4"
          aria-label="Primary navigation"
        >
          <a href="#about" className="shrink-0">
            <SiteLogo compact tone={isScrolled ? "dark" : "light"} />
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "font-inter text-sm font-medium transition-colors",
                  isScrolled
                    ? "text-[var(--cv-muted)] hover:text-[var(--cv-blue)]"
                    : "text-white/84 hover:text-white",
                )}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="#join"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "rounded-full px-6 font-inter font-semibold transition-transform hover:-translate-y-0.5",
                isScrolled
                  ? "border-black/10 bg-white/88 text-[var(--cv-black)] shadow-soft"
                  : "border-white/20 bg-white/92 text-[var(--cv-black)] shadow-[0_12px_28px_rgb(5_5_5_/_0.2)]",
              )}
            >
              Join Our Community
              <ArrowRight data-icon="inline-end" />
            </a>
          </div>

          <Button
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className={cn(
              "rounded-full lg:hidden",
              isScrolled
                ? "border-black/10 bg-white/88 text-[var(--cv-black)]"
                : "border-white/18 bg-black/20 text-white backdrop-blur-md",
            )}
            size="icon"
            variant="outline"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X /> : <Menu />}
          </Button>
        </nav>
      </motion.div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className={cn(
              "page-shell mt-3 rounded-[2rem] p-6 shadow-soft backdrop-blur-xl lg:hidden",
              isScrolled
                ? "border border-black/8 bg-[rgb(255_255_255_/_0.94)]"
                : "border border-white/14 bg-[rgb(5_5_5_/_0.5)] text-white",
            )}
          >
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-2xl px-4 py-3 font-inter text-base font-medium transition-colors",
                    isScrolled
                      ? "border border-black/6 text-[var(--cv-black)] hover:bg-[var(--cv-light-green)]/20"
                      : "border border-white/12 text-white hover:bg-white/8",
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#join"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mt-2 rounded-full bg-[var(--cv-blue)] px-6 font-inter font-semibold text-[var(--cv-off-white)] transition-transform hover:-translate-y-0.5"
                )}
                onClick={() => setIsOpen(false)}
              >
                Join Our Community
                <ArrowRight data-icon="inline-end" />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
