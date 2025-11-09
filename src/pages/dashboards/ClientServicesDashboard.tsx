import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockProjects } from "@/data/mockProjects";
import { mockBriefs } from "@/data/mockBriefs";
import { Badge } from "@/components/ui/badge";

const ClientServicesDashboard = () => {
  const activeProjects = mockProjects.filter(p => p.status !== 'complete');
  const unassignedBriefs = mockBriefs.filter(b => b.status === 'unassigned');

  return (
    <DashboardLayout role="client-services" userName="Michael Chen" unreadNotifications={4}>
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">Client Services Dashboard</h1>
        
        <div className="grid gap-4 md:grid-cols-3">
          <Card><CardContent className="pt-6"><div className="text-2xl font-bold">{activeProjects.length}</div><p className="text-sm text-muted-foreground">Active Projects</p></CardContent></Card>
          <Card><CardContent className="pt-6"><div className="text-2xl font-bold">{unassignedBriefs.length}</div><p className="text-sm text-muted-foreground">Unassigned Briefs</p></CardContent></Card>
          <Card><CardContent className="pt-6"><div className="text-2xl font-bold">12</div><p className="text-sm text-muted-foreground">Clients Managed</p></CardContent></Card>
        </div>

        <Card>
          <CardHeader><CardTitle>Recent Projects</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {activeProjects.slice(0, 6).map(project => (
              <div key={project.id} className="flex justify-between items-center p-4 bg-muted/50 rounded-lg">
                <div><p className="font-medium">{project.title}</p><p className="text-sm text-muted-foreground">{project.clientName}</p></div>
                <Badge>{project.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ClientServicesDashboard;
