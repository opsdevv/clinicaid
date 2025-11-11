import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { LottieIcon } from "./LottieIcon";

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
  
  const getAnimation = (isCompleted: boolean, isCurrent: boolean) => {
    if (isCompleted) return "https://lottie.host/d2f6e1c2-3b4e-4d8f-9f8e-2c1a5b7d3e9f/9mF7hK2sLp.json";
    if (isCurrent) return "https://lottie.host/9e2f1d3a-4c6b-5e8f-9a7b-3d2c6e8f4a9b/7mP9hQ3rKx.json";
    return "https://lottie.host/5f3e2d1a-4c6b-5e8f-8a7b-1d3c5e7f2a4b/2mN6jP1rGv.json";
  };
  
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
                isCompleted && "bg-green-500/20",
                isCurrent && "bg-primary/20 ring-2 ring-primary",
                isUpcoming && "bg-muted"
              )}>
                <div className="h-5 w-5">
                  <LottieIcon 
                    url={getAnimation(isCompleted, isCurrent)} 
                    loop={isCurrent}
                  />
                </div>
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
