import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockProjects } from "@/data/mockProjects";
import { mockBriefs } from "@/data/mockBriefs";
import { mockClients } from "@/data/mockClients";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Search, 
  FolderOpen, 
  Users, 
  FileText, 
  Cloud, 
  Share2,
  TrendingUp,
  CheckCircle2,
  Clock,
  AlertCircle,
  Star,
  Filter
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ClientServicesDashboard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const activeProjects = mockProjects.filter(p => p.status !== 'complete');
  const unassignedBriefs = mockBriefs.filter(b => b.status === 'unassigned');
  const completedProjects = mockProjects.filter(p => p.status === 'complete');
  const totalProjects = mockProjects.length;
  const completionRate = Math.round((completedProjects.length / totalProjects) * 100);
  const avgSatisfaction = 4.6;

  // Filter projects based on search and filters
  const filteredProjects = mockProjects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.clientName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || project.status === statusFilter;
    const matchesPriority = priorityFilter === "all" || project.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'briefed': 'bg-secondary text-secondary-foreground',
      'assigned': 'bg-blue-500 text-white',
      'in-progress': 'bg-primary text-primary-foreground',
      'review': 'bg-amber-500 text-white',
      'sent-to-client': 'bg-purple-500 text-white',
      'awaiting-feedback': 'bg-orange-500 text-white',
      'approved': 'bg-green-500 text-white',
      'complete': 'bg-muted text-muted-foreground',
      'on-hold': 'bg-red-500 text-white'
    };
    return colors[status] || 'bg-muted text-muted-foreground';
  };

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      'urgent': 'text-red-600 border-red-600',
      'high': 'text-orange-600 border-orange-600',
      'medium': 'text-blue-600 border-blue-600',
      'low': 'text-muted-foreground border-muted-foreground'
    };
    return colors[priority] || 'text-muted-foreground border-muted-foreground';
  };

  return (
    <DashboardLayout role="client-services" userName="Michael Chen" unreadNotifications={4}>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
            Client Services Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">Manage projects, clients, and deliverables</p>
        </div>

        {/* Enhanced Overview Cards */}
        <div className="grid gap-4 md:grid-cols-5">
          <Card className="shadow-elevation hover:shadow-glow transition-smooth">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Projects</p>
                  <div className="text-3xl font-bold mt-2">{activeProjects.length}</div>
                </div>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FolderOpen className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-elevation hover:shadow-glow transition-smooth">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Unassigned Briefs</p>
                  <div className="text-3xl font-bold mt-2">{unassignedBriefs.length}</div>
                </div>
                <div className="h-12 w-12 rounded-lg bg-amber-500/10 flex items-center justify-center">
                  <AlertCircle className="h-6 w-6 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-elevation hover:shadow-glow transition-smooth">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Clients Managed</p>
                  <div className="text-3xl font-bold mt-2">{mockClients.length}</div>
                </div>
                <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-elevation hover:shadow-glow transition-smooth">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Completion Rate</p>
                  <div className="text-3xl font-bold mt-2">{completionRate}%</div>
                </div>
                <div className="h-12 w-12 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-elevation hover:shadow-glow transition-smooth">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Satisfaction Score</p>
                  <div className="flex items-center gap-1 mt-2">
                    <span className="text-3xl font-bold">{avgSatisfaction}</span>
                    <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                  </div>
                </div>
                <div className="h-12 w-12 rounded-lg bg-amber-500/10 flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter Bar */}
        <Card className="shadow-elevation">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search projects or clients..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="briefed">Briefed</SelectItem>
                    <SelectItem value="assigned">Assigned</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="review">Review</SelectItem>
                    <SelectItem value="sent-to-client">Sent to Client</SelectItem>
                    <SelectItem value="awaiting-feedback">Awaiting Feedback</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priority</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs Section */}
        <Tabs defaultValue="projects" className="space-y-4">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="projects" className="flex items-center gap-2">
              <FolderOpen className="h-4 w-4" />
              Projects
            </TabsTrigger>
            <TabsTrigger value="clients" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Clients
            </TabsTrigger>
            <TabsTrigger value="reports" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Reports
            </TabsTrigger>
            <TabsTrigger value="files" className="flex items-center gap-2">
              <Cloud className="h-4 w-4" />
              Files
            </TabsTrigger>
            <TabsTrigger value="social" className="flex items-center gap-2">
              <Share2 className="h-4 w-4" />
              Social
            </TabsTrigger>
          </TabsList>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-4">
            <Card className="shadow-elevation">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FolderOpen className="h-5 w-5 text-primary" />
                  All Projects ({filteredProjects.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {filteredProjects.map(project => (
                  <div 
                    key={project.id} 
                    className="p-4 bg-muted/30 rounded-lg border border-border hover:bg-muted/50 transition-smooth"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-lg">{project.title}</h3>
                          <Badge 
                            variant="outline" 
                            className={getPriorityColor(project.priority)}
                          >
                            {project.priority}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{project.clientName}</p>
                        <p className="text-xs text-muted-foreground mt-1">{project.description}</p>
                      </div>
                      <Badge className={getStatusColor(project.status)}>
                        {project.status.replace('-', ' ')}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Due: {project.deadline}
                        </span>
                        <span>{project.progress}% Complete</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </div>

                    <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                      <span>Department: {project.department}</span>
                      {project.budget && <span>Budget: ${project.budget.toLocaleString()}</span>}
                      <span>Revisions: {project.revisionCount}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Clients Tab */}
          <TabsContent value="clients" className="space-y-4">
            <Card className="shadow-elevation">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Active Clients ({mockClients.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockClients.map(client => (
                  <div 
                    key={client.id} 
                    className="p-4 bg-muted/30 rounded-lg border border-border hover:bg-muted/50 transition-smooth"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">{client.name}</h3>
                        <p className="text-sm text-muted-foreground">{client.industry}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Contact: {client.contactPerson} • {client.email}
                        </p>
                      </div>
                      <Badge variant="outline" className={client.status === 'active' ? 'bg-green-500/10 text-green-700 border-green-500' : ''}>
                        {client.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-4">
            <Card className="shadow-elevation">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Reports & Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Advanced reporting features coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Files Tab */}
          <TabsContent value="files" className="space-y-4">
            <Card className="shadow-elevation">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cloud className="h-5 w-5 text-primary" />
                  OneDrive Integration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <Cloud className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>OneDrive integration coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Social Tab */}
          <TabsContent value="social" className="space-y-4">
            <Card className="shadow-elevation">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Share2 className="h-5 w-5 text-primary" />
                  Social Media Accounts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12 text-muted-foreground">
                  <Share2 className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>Social media management coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default ClientServicesDashboard;
