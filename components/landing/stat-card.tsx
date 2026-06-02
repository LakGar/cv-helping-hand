import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type StatCardProps = {
  value: string;
  label: string;
};

export function StatCard({ value, label }: StatCardProps) {
  return (
    <Card className="h-full border border-white/10 bg-white/8 py-0 text-[var(--cv-off-white)] shadow-none backdrop-blur-sm">
      <CardHeader className="pb-2 pt-5">
        <CardTitle className="font-heading text-[2.8rem] leading-none md:text-[3.4rem]">
          {value}
        </CardTitle>
      </CardHeader>
      <CardContent className="pb-5 font-inter text-sm leading-6 text-white/78 md:text-base">
        {label}
      </CardContent>
    </Card>
  );
}
