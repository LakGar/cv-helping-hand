import type { LucideIcon } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  accentClassName?: string;
};

export function FeatureCard({
  icon: Icon,
  title,
  description,
  accentClassName = "bg-[var(--cv-blue)] text-[var(--cv-off-white)]",
}: FeatureCardProps) {
  return (
    <Card className=" border-0 bg-white/88 py-0 shadow-soft">
      <CardHeader className="gap-5 pt-6">
        <div
          className={`inline-flex size-12 items-center justify-center rounded-2xl ${accentClassName}`}
        >
          <Icon className="size-5" />
        </div>
        <CardTitle className="font-heading text-[1.8rem] leading-[1.02]">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pb-6 font-inter text-base leading-7 text-[var(--cv-muted)]">
        {description}
      </CardContent>
    </Card>
  );
}
