import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { CheckCircle2, Circle, Clock } from "lucide-react";

const workflowSteps = [
  "briefed",
  "assigned", 
  "in-progress",
  "review",
  "sent-to-client",
  "awaiting-feedback",
  "approved"
] as const;

const stepLabels: Record<typeof workflowSteps[number], string> = {
  "briefed": "Briefed",
  "assigned": "Assigned",
  "in-progress": "In Progress",
  "review": "Review",
  "sent-to-client": "Sent to Client",
  "awaiting-feedback": "Awaiting Feedback",
  "approved": "Approved"
};

interface WorkflowTrackerProps {
  currentStatus: string;
  className?: string;
}

export const WorkflowTracker = ({ currentStatus, className }: WorkflowTrackerProps) => {
  const currentIndex = workflowSteps.indexOf(currentStatus as any);
  
  return (
    <div className={cn("flex items-center gap-2 overflow-x-auto pb-2", className)}>
      {workflowSteps.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isUpcoming = index > currentIndex;
        
        return (
          <div key={step} className="flex items-center gap-2 flex-shrink-0">
            <div className="flex flex-col items-center gap-1">
              <div className={cn(
                "h-8 w-8 rounded-full flex items-center justify-center transition-all",
                isCompleted && "bg-green-500/20 text-green-700 dark:text-green-400",
                isCurrent && "bg-primary/20 text-primary ring-2 ring-primary",
                isUpcoming && "bg-muted text-muted-foreground"
              )}>
                {isCompleted ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : isCurrent ? (
                  <Clock className="h-4 w-4" />
                ) : (
                  <Circle className="h-4 w-4" />
                )}
              </div>
              <span className={cn(
                "text-xs font-medium whitespace-nowrap",
                isCurrent && "text-primary font-semibold",
                isCompleted && "text-muted-foreground",
                isUpcoming && "text-muted-foreground"
              )}>
                {stepLabels[step]}
              </span>
            </div>
            {index < workflowSteps.length - 1 && (
              <div className={cn(
                "h-0.5 w-8 transition-all",
                isCompleted ? "bg-green-500/40" : "bg-border"
              )} />
            )}
          </div>
        );
      })}
    </div>
  );
};
