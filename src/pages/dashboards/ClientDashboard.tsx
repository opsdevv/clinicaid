import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockProjects } from "@/data/mockProjects";
import { Badge } from "@/components/ui/badge";

const ClientDashboard = () => {
  const myProjects = mockProjects.filter(p => p.clientId === 'client-001');

  return (
    <DashboardLayout role="client" userName="John Smith" unreadNotifications={1}>
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">My Projects</h1>
        <Card>
          <CardHeader><CardTitle>Active Projects</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {myProjects.map(project => (
              <div key={project.id} className="p-4 bg-muted/50 rounded-lg">
                <div className="flex justify-between"><p className="font-medium">{project.title}</p><Badge>{project.status}</Badge></div>
                <p className="text-sm text-muted-foreground mt-2">{project.description}</p>
                <div className="flex gap-4 mt-2 text-xs"><span>Progress: {project.progress}%</span><span>Due: {project.deadline}</span></div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ClientDashboard;
