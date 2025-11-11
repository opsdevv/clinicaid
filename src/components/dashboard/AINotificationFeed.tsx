import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { LottieIcon } from "./LottieIcon";

interface AINotification {
  id: string;
  type: "alert" | "info" | "warning" | "success";
  message: string;
  timestamp: string;
  priority: "low" | "medium" | "high";
}

const mockNotifications: AINotification[] = [
  {
    id: "1",
    type: "alert",
    message: "2 new briefs unassigned.",
    timestamp: "5 min ago",
    priority: "high"
  },
  {
    id: "2",
    type: "warning",
    message: "Client ABC has 3 pending approvals.",
    timestamp: "15 min ago",
    priority: "high"
  },
  {
    id: "3",
    type: "alert",
    message: "Project 'Summer Campaign' deadline approaching in 2 days.",
    timestamp: "1 hour ago",
    priority: "medium"
  },
  {
    id: "4",
    type: "info",
    message: "5 tasks completed today by your team.",
    timestamp: "2 hours ago",
    priority: "low"
  },
  {
    id: "5",
    type: "warning",
    message: "Client XYZ hasn't responded in 5 days.",
    timestamp: "3 hours ago",
    priority: "medium"
  },
  {
    id: "6",
    type: "success",
    message: "Weekly report for Tech Startup Inc. is ready.",
    timestamp: "4 hours ago",
    priority: "low"
  }
];

export const AINotificationFeed = () => {
  const getAnimation = (type: AINotification["type"]) => {
    switch (type) {
      case "alert":
        return "https://lottie.host/7f4e3d2a-1c5b-4e9f-8a6b-2d1c5e7f3a8b/5wK8hL2sNp.json";
      case "warning":
        return "https://lottie.host/9e2f1d3a-4c6b-5e8f-9a7b-3d2c6e8f4a9b/7mP9hQ3rKx.json";
      case "info":
        return "https://lottie.host/6d3e2f1a-5c7b-4e9f-8a6b-1d4c7e8f2a5b/4nR8jT2sLw.json";
      case "success":
        return "https://lottie.host/8f4e3d2a-6c7b-5e9f-9a8b-2d5c7e9f3a6b/6pS9hU3rMz.json";
    }
  };

  const getPriorityColor = (priority: AINotification["priority"]) => {
    switch (priority) {
      case "high":
        return "bg-red-500/10 text-red-700 border-red-500";
      case "medium":
        return "bg-amber-500/10 text-amber-700 border-amber-500";
      case "low":
        return "bg-blue-500/10 text-blue-700 border-blue-500";
    }
  };

  return (
    <Card className="shadow-elevation">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-primary" />
          AI Smart Notifications
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[400px] pr-4">
          <div className="space-y-3">
            {mockNotifications.map((notification) => (
              <div
                key={notification.id}
                className="p-3 bg-muted/30 rounded-lg border border-border hover:bg-muted/50 transition-smooth"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 h-8 w-8 flex-shrink-0">
                    <LottieIcon url={getAnimation(notification.type)} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{notification.message}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">{notification.timestamp}</span>
                      <Badge variant="outline" className={getPriorityColor(notification.priority)}>
                        {notification.priority}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
