import { cn } from "@/lib/utils";

type BadgeVariant = "success" | "warning" | "danger" | "neutral" | "info";

const variantClasses: Record<BadgeVariant, string> = {
  success: "bg-success/20 text-success border-success/30",
  warning: "bg-warning/20 text-warning border-warning/30",
  danger: "bg-destructive/20 text-destructive border-destructive/30",
  neutral: "bg-muted text-muted-foreground border-border",
  info: "bg-primary/20 text-primary border-primary/30",
};

interface StatusBadgeProps {
  label: string;
  variant: BadgeVariant;
  className?: string;
}

const StatusBadge = ({ label, variant, className }: StatusBadgeProps) => (
  <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border", variantClasses[variant], className)}>
    {label}
  </span>
);

export default StatusBadge;
