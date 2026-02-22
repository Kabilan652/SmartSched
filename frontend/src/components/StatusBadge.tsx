type BadgeVariant = "success" | "warning" | "info" | "destructive" | "muted";

const styles: Record<BadgeVariant, string> = {
  success: "bg-success/15 text-success border-success/25",
  warning: "bg-warning/15 text-warning border-warning/25",
  info: "bg-info/15 text-info border-info/25",
  destructive: "bg-destructive/15 text-destructive border-destructive/25",
  muted: "bg-muted text-muted-foreground border-border",
};

export default function StatusBadge({ label, variant }: { label: string; variant: BadgeVariant }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold font-mono uppercase tracking-wider border ${styles[variant]}`}>
      {label}
    </span>
  );
}

export function jobStatusVariant(status: string): BadgeVariant {
  switch (status) {
    case "Running": return "info";
    case "Completed": return "success";
    case "Waiting": return "warning";
    default: return "muted";
  }
}

export function machineStatusVariant(status: string): BadgeVariant {
  switch (status) {
    case "FREE": return "success";
    case "BUSY": return "destructive";
    default: return "warning";
  }
}

export function workerAvailabilityVariant(status: string): BadgeVariant {
  switch (status) {
    case "Available": return "success";
    case "Assigned": return "info";
    default: return "destructive";
  }
}

export function priorityVariant(p: string): BadgeVariant {
  switch (p) {
    case "High": return "destructive";
    case "Medium": return "warning";
    default: return "muted";
  }
}
