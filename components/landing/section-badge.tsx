import { cn } from "@/lib/utils";

type SectionBadgeProps = {
  children: React.ReactNode;
  className?: string;
  invert?: boolean;
};

export function SectionBadge({
  children,
  className,
  invert = false,
}: SectionBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 rounded-full border px-4 py-2 font-inter text-[0.72rem] font-semibold tracking-[0.24em]",
        invert
          ? "border-white/15 bg-white/8 text-[var(--cv-off-white)]"
          : "border-black/8 bg-white/80 text-[var(--cv-green)]",
        className
      )}
    >
      <span
        className={cn(
          "size-2 rounded-full",
          invert ? "bg-[var(--cv-light-green)]" : "bg-[var(--cv-orange)]"
        )}
      />
      <span>{children}</span>
    </div>
  );
}
