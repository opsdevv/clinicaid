import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Clock } from "lucide-react";
import { useState } from "react";
import { mockProjects } from "@/data/mockProjects";

export const CalendarView = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  // Get projects with deadlines
  const projectsWithDeadlines = mockProjects
    .filter(p => p.deadline)
    .map(p => ({
      ...p,
      deadlineDate: new Date(p.deadline)
    }));

  // Get projects for selected date
  const selectedDateProjects = selectedDate
    ? projectsWithDeadlines.filter(p => {
        const deadlineDate = p.deadlineDate;
        return (
          deadlineDate.getDate() === selectedDate.getDate() &&
          deadlineDate.getMonth() === selectedDate.getMonth() &&
          deadlineDate.getFullYear() === selectedDate.getFullYear()
        );
      })
    : [];

  // Highlight dates with deadlines
  const datesWithDeadlines = projectsWithDeadlines.map(p => p.deadlineDate);

  return (
    <Card className="shadow-elevation">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CalendarIcon className="h-5 w-5 text-primary" />
          Deadlines & Review Cycles
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border"
              modifiers={{
                deadline: datesWithDeadlines
              }}
              modifiersClassNames={{
                deadline: "bg-primary/10 font-bold"
              }}
            />
          </div>
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Clock className="h-4 w-4" />
              {selectedDate ? selectedDate.toLocaleDateString() : "Select a date"}
            </h3>
            {selectedDateProjects.length > 0 ? (
              <div className="space-y-2">
                {selectedDateProjects.map(project => (
                  <div
                    key={project.id}
                    className="p-3 bg-muted/30 rounded-lg border border-border"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <p className="font-medium text-sm">{project.title}</p>
                        <p className="text-xs text-muted-foreground">{project.clientName}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {project.priority}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No deadlines on this date</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
