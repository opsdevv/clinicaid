import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockSocialPosts } from "@/data/mockSocialMedia";

const DigitalDashboard = () => {
  return (
    <DashboardLayout role="digital" userName="Ryan O'Connor" unreadNotifications={3}>
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">Digital Marketing Dashboard</h1>
        <Card>
          <CardHeader><CardTitle>Scheduled Posts</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {mockSocialPosts.slice(0, 5).map(post => (
              <div key={post.id} className="p-4 bg-muted/50 rounded-lg">
                <p className="font-medium">{post.clientName} - {post.platform}</p>
                <p className="text-sm mt-2">{post.content.slice(0, 100)}...</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default DigitalDashboard;
