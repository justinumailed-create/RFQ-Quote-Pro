import { cn } from "@/lib/utils";
import { statusColors, statusLabels } from "@/lib/data";

export function StatusBadge({
  status,
  className,
}: {
  status: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium tracking-wide",
        statusColors[status] ?? "bg-stone-100 text-stone-600",
        className
      )}
    >
      {statusLabels[status] ?? status}
    </span>
  );
}
