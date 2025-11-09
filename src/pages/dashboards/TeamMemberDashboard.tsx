import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockTasks } from "@/data/mockTasks";
import { Badge } from "@/components/ui/badge";

const TeamMemberDashboard = () => {
  const myTasks = mockTasks.filter(t => t.assignedTo === 'tm-1');

  return (
    <DashboardLayout role="team-member" userName="David Kim" unreadNotifications={2}>
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">My Tasks</h1>
        
        <Card>
          <CardHeader><CardTitle>Assigned Tasks</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {myTasks.map(task => (
              <div key={task.id} className="p-4 bg-muted/50 rounded-lg">
                <div className="flex justify-between"><p className="font-medium">{task.title}</p><Badge>{task.status}</Badge></div>
                <p className="text-sm text-muted-foreground mt-2">{task.projectTitle}</p>
                <p className="text-xs text-muted-foreground">Due: {task.deadline}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default TeamMemberDashboard;
