import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { mockDashboardStats, mockWorkloadDistribution, mockPerformanceMetrics, mockAIInsights } from "@/data/mockReports";
import { mockNotifications } from "@/data/mockNotifications";
import { Users, Briefcase, CheckCircle, AlertCircle, TrendingUp, Clock } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const AdminDashboard = () => {
  const stats = mockDashboardStats;
  const unreadNotifications = mockNotifications.filter(n => !n.read).length;

  return (
    <DashboardLayout role="admin" userName="Sarah Thompson" unreadNotifications={unreadNotifications}>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, Sarah. Here's your agency overview.</p>
        </div>

        {/* Key Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="shadow-elevation">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalClients}</div>
              <p className="text-xs text-muted-foreground">
                {stats.activeClients} active
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-elevation">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
              <Briefcase className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeProjects}</div>
              <p className="text-xs text-muted-foreground">
                {stats.completedProjects} completed this month
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-elevation">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Task Completion</CardTitle>
              <CheckCircle className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round((stats.completedTasks / stats.totalTasks) * 100)}%</div>
              <p className="text-xs text-muted-foreground">
                {stats.completedTasks} of {stats.totalTasks} tasks
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-elevation">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Team Efficiency</CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.teamEfficiency}%</div>
              <p className="text-xs text-muted-foreground">
                Avg turnaround: {stats.averageTurnaround} days
              </p>
            </CardContent>
          </Card>
        </div>

        {/* AI Insights & Notifications */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="shadow-elevation">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                AI Insights
              </CardTitle>
              <CardDescription>AI-generated performance summaries</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockAIInsights.slice(0, 5).map((insight, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                  <p className="text-sm flex-1">{insight}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="shadow-elevation">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-primary" />
                Smart Notifications
              </CardTitle>
              <CardDescription>Priority alerts and updates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockNotifications.filter(n => !n.read).slice(0, 5).map((notification) => (
                <div key={notification.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                  <Badge variant={notification.priority === 'high' ? 'destructive' : 'secondary'}>
                    {notification.priority}
                  </Badge>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{notification.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Workload Distribution */}
        <Card className="shadow-elevation">
          <CardHeader>
            <CardTitle>Workload Distribution</CardTitle>
            <CardDescription>Team capacity and task allocation by department</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {mockWorkloadDistribution.map((dept) => (
                <div key={dept.department} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{dept.department}</p>
                      <p className="text-sm text-muted-foreground">
                        {dept.activeTasks} active • {dept.completedTasks} completed
                      </p>
                    </div>
                    <Badge variant={dept.utilizationRate > 85 ? 'destructive' : 'secondary'}>
                      {dept.utilizationRate}% utilized
                    </Badge>
                  </div>
                  <Progress value={dept.utilizationRate} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Team Performance */}
        <Card className="shadow-elevation">
          <CardHeader>
            <CardTitle>Team Performance Metrics</CardTitle>
            <CardDescription>Individual efficiency scores and on-time delivery rates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockPerformanceMetrics.map((member) => (
                <div key={member.userId} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold">
                      {member.userName.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium">{member.userName}</p>
                      <p className="text-sm text-muted-foreground">{member.department}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 text-sm">
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">Tasks</p>
                      <p className="font-medium">{member.tasksCompleted}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">On-Time</p>
                      <p className="font-medium">{member.onTimeDelivery}%</p>
                    </div>
                    <div className="text-center">
                      <Badge className="bg-primary/20 text-primary hover:bg-primary/30">
                        Score: {member.efficiencyScore}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
