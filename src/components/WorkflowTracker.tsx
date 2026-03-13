import { WORKFLOW_ORDER, STATUS_LABELS, ApplicationStatus } from "@/lib/mock-data";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface WorkflowTrackerProps {
  currentStatus: ApplicationStatus;
}

export function WorkflowTracker({ currentStatus }: WorkflowTrackerProps) {
  const currentIdx = WORKFLOW_ORDER.indexOf(currentStatus);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {WORKFLOW_ORDER.map((status, idx) => {
          const isCompleted = idx < currentIdx;
          const isCurrent = idx === currentIdx;
          return (
            <div key={status} className="flex flex-col items-center flex-1">
              <div className="flex items-center w-full">
                {idx > 0 && (
                  <div className={cn(
                    "flex-1 h-0.5",
                    isCompleted ? "bg-primary" : "bg-border"
                  )} />
                )}
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
                  isCompleted && "bg-primary text-primary-foreground",
                  isCurrent && "bg-primary text-primary-foreground ring-4 ring-primary/20",
                  !isCompleted && !isCurrent && "bg-muted text-muted-foreground"
                )}>
                  {isCompleted ? <Check className="w-4 h-4" /> : idx + 1}
                </div>
                {idx < WORKFLOW_ORDER.length - 1 && (
                  <div className={cn(
                    "flex-1 h-0.5",
                    isCompleted ? "bg-primary" : "bg-border"
                  )} />
                )}
              </div>
              <span className={cn(
                "text-[10px] mt-1 text-center leading-tight max-w-[80px]",
                isCurrent ? "font-semibold text-primary" : "text-muted-foreground"
              )}>
                {STATUS_LABELS[status]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
