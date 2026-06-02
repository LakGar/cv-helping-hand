import { cn } from "@/lib/utils";
import Image from "next/image";

type SiteLogoProps = {
  className?: string;
  compact?: boolean;
  tone?: "dark" | "light";
};

export function SiteLogo({
  className,
  compact = false,
  tone = "dark",
}: SiteLogoProps) {
  const isLight = tone === "light";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="rounded-full bg-white">
        <Image
          src="/images/landing/logo.png"
          alt="Central Valley Helping Hands logo"
          width={52}
          height={52}
          priority
          className="h-12 w-12 rounded-full object-contain"
        />
      </div>

      <div className="leading-none">
        <p
          className={cn(
            "font-heading text-[1.1rem] tracking-[0.02em]",
            isLight ? "text-[var(--cv-off-white)]" : "text-[var(--cv-black)]",
          )}
        >
          Central Valley
        </p>

        <p
          className={cn(
            "font-heading text-[1.1rem] tracking-[0.02em]",
            isLight ? "text-[var(--cv-off-white)]" : "text-[var(--cv-black)]",
          )}
        >
          Helping Hands
        </p>

        {!compact ? (
          <p
            className={cn(
              "mt-1 font-inter text-xs tracking-[0.22em]",
              isLight ? "text-white/70" : "text-[var(--cv-muted)]",
            )}
          >
            Supporting Our Community
          </p>
        ) : null}
      </div>
    </div>
  );
}
