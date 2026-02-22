import { LucideIcon } from "lucide-react";

interface SummaryCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  variant?: "default" | "success" | "warning" | "info" | "destructive";
}

const variantStyles: Record<string, string> = {
  default: "border-border",
  success: "border-success/30",
  warning: "border-warning/30",
  info: "border-info/30",
  destructive: "border-destructive/30",
};

const iconStyles: Record<string, string> = {
  default: "bg-muted text-muted-foreground",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  info: "bg-info/10 text-info",
  destructive: "bg-destructive/10 text-destructive",
};

export default function SummaryCard({ title, value, icon: Icon, variant = "default" }: SummaryCardProps) {
  return (
    <div className={`bg-card rounded-lg border ${variantStyles[variant]} p-4`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{title}</p>
          <p className="text-2xl font-bold text-card-foreground font-mono">{value}</p>
        </div>
        <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${iconStyles[variant]}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
