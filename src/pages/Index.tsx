import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Users, TrendingUp, Zap, Calendar, FileText } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Background shapes */}
      <div className="bg-shapes">
        <div className="floating-shape"></div>
        <div className="floating-shape"></div>
        <div className="floating-shape"></div>
        <div className="floating-shape"></div>
        <div className="floating-shape"></div>
        <div className="floating-shape"></div>
      </div>
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-primary-light to-secondary bg-clip-text text-transparent">
            Agency Workflow Management
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Streamline your advertising agency with AI-powered insights, seamless collaboration, and intelligent reporting.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="shadow-glow transition-smooth hover:scale-105" asChild>
              <Link to="/dashboard/admin">View Admin Dashboard</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/dashboard/client">Client Portal</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Built for Modern Agencies
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to manage clients, projects, and teams efficiently
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="shadow-elevation transition-smooth hover:scale-105">
            <CardHeader>
              <Shield className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>Role-Based Access</CardTitle>
              <CardDescription>
                Secure dashboards for admins, client services, team members, digital teams, and clients
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="shadow-elevation transition-smooth hover:scale-105">
            <CardHeader>
              <TrendingUp className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>AI-Powered Insights</CardTitle>
              <CardDescription>
                Smart notifications, efficiency scoring, and automated reporting with actionable recommendations
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="shadow-elevation transition-smooth hover:scale-105">
            <CardHeader>
              <Users className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>Team Collaboration</CardTitle>
              <CardDescription>
                Seamless task assignment, file sharing, and feedback cycles with version control
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="shadow-elevation transition-smooth hover:scale-105">
            <CardHeader>
              <Zap className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>Social Media Management</CardTitle>
              <CardDescription>
                Connect accounts, schedule posts, and analyze performance across all platforms
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="shadow-elevation transition-smooth hover:scale-105">
            <CardHeader>
              <Calendar className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>Deadline Tracking</CardTitle>
              <CardDescription>
                Visual calendars, automated reminders, and smart workload distribution
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="shadow-elevation transition-smooth hover:scale-105">
            <CardHeader>
              <FileText className="w-12 h-12 mb-4 text-primary" />
              <CardTitle>Advanced Reporting</CardTitle>
              <CardDescription>
                Generate client reports, performance analytics, and export to PDF, CSV, or Excel
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Dashboard Links Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Access Your Dashboard
          </h2>
          <p className="text-lg text-muted-foreground">
            Select your role to view the demo dashboard
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Link to="/dashboard/admin">
            <Card className="hover:shadow-glow transition-smooth cursor-pointer">
              <CardHeader>
                <CardTitle className="text-primary">Admin Dashboard</CardTitle>
                <CardDescription>
                  Full control, analytics, and user management
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/dashboard/client-services">
            <Card className="hover:shadow-glow transition-smooth cursor-pointer">
              <CardHeader>
                <CardTitle className="text-primary">Client Services</CardTitle>
                <CardDescription>
                  Manage briefs, assign tasks, and client communication
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/dashboard/team-member">
            <Card className="hover:shadow-glow transition-smooth cursor-pointer">
              <CardHeader>
                <CardTitle className="text-primary">Team Member</CardTitle>
                <CardDescription>
                  View tasks, upload work, and track progress
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/dashboard/digital">
            <Card className="hover:shadow-glow transition-smooth cursor-pointer">
              <CardHeader>
                <CardTitle className="text-primary">Digital Marketing</CardTitle>
                <CardDescription>
                  Social media management and campaign analytics
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/dashboard/client">
            <Card className="hover:shadow-glow transition-smooth cursor-pointer">
              <CardHeader>
                <CardTitle className="text-primary">Client Portal</CardTitle>
                <CardDescription>
                  Submit briefs, track projects, and approve work
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground">
              © 2024 Agency Workflow Management. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/cgv" className="text-muted-foreground hover:text-primary transition-smooth">
                Terms
              </Link>
              <Link to="/politique-confidentialite" className="text-muted-foreground hover:text-primary transition-smooth">
                Privacy
              </Link>
              <Link to="/mentions-legales" className="text-muted-foreground hover:text-primary transition-smooth">
                Legal
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
