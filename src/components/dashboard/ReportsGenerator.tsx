import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, FileText, TrendingUp, Calendar } from "lucide-react";
import { useState } from "react";
import { mockClients } from "@/data/mockClients";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export const ReportsGenerator = () => {
  const [selectedClient, setSelectedClient] = useState<string>("all");
  const [reportPeriod, setReportPeriod] = useState<string>("monthly");
  const { toast } = useToast();

  const handleGenerateReport = () => {
    const clientName = selectedClient === "all" 
      ? "All Clients" 
      : mockClients.find(c => c.id === selectedClient)?.name || "Unknown";
    
    toast({
      title: "Report Generated",
      description: `${reportPeriod === "weekly" ? "Weekly" : "Monthly"} report for ${clientName} is ready for download.`,
    });
  };

  const handleDownloadReport = () => {
    toast({
      title: "Downloading Report",
      description: "Your client status report is being downloaded.",
    });
  };

  return (
    <Card className="shadow-elevation">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          AI Reporting & Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Report Configuration */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Select Client</label>
            <Select value={selectedClient} onValueChange={setSelectedClient}>
              <SelectTrigger>
                <SelectValue placeholder="Choose client" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Clients</SelectItem>
                {mockClients.map(client => (
                  <SelectItem key={client.id} value={client.id}>
                    {client.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Report Period</label>
            <Select value={reportPeriod} onValueChange={setReportPeriod}>
              <SelectTrigger>
                <SelectValue placeholder="Choose period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weekly">Weekly Summary</SelectItem>
                <SelectItem value="monthly">Monthly Summary</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button onClick={handleGenerateReport} className="flex-1">
            <TrendingUp className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Button variant="outline" onClick={handleDownloadReport}>
            <Download className="h-4 w-4 mr-2" />
            Download PDF
          </Button>
        </div>

        {/* Recent Reports */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Recent Reports
          </h3>
          <div className="space-y-2">
            {[
              { id: "1", client: "Tech Startup Inc.", period: "Monthly", date: "Jan 2025", status: "Ready" },
              { id: "2", client: "E-commerce Brand", period: "Weekly", date: "Week 3, Jan 2025", status: "Ready" },
              { id: "3", client: "Finance Corp", period: "Monthly", date: "Dec 2024", status: "Ready" }
            ].map(report => (
              <div
                key={report.id}
                className="p-3 bg-muted/30 rounded-lg border border-border hover:bg-muted/50 transition-smooth flex items-center justify-between"
              >
                <div>
                  <p className="text-sm font-medium">{report.client}</p>
                  <p className="text-xs text-muted-foreground">
                    {report.period} - {report.date}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-green-500/10 text-green-700 border-green-500">
                    {report.status}
                  </Badge>
                  <Button size="sm" variant="ghost">
                    <Download className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
