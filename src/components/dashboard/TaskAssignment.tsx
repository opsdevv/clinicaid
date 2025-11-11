import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserPlus, Calendar as CalendarIcon, Flag } from "lucide-react";
import { useState } from "react";
import { mockUsers } from "@/data/mockUsers";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface TaskAssignmentProps {
  projectId?: string;
  projectTitle?: string;
}

export const TaskAssignment = ({ projectId, projectTitle }: TaskAssignmentProps) => {
  const [assignedUser, setAssignedUser] = useState<string>("");
  const [priority, setPriority] = useState<string>("medium");
  const [deadline, setDeadline] = useState<string>("");
  const { toast } = useToast();

  const handleAssign = () => {
    const user = mockUsers.find(u => u.id === assignedUser);
    toast({
      title: "Task Assigned",
      description: `Task assigned to ${user?.name} with ${priority} priority.`,
    });
    setAssignedUser("");
    setPriority("medium");
    setDeadline("");
  };

  const teamMembers = mockUsers.filter(u => u.role === "team-member" || u.role === "digital");

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <UserPlus className="h-4 w-4 mr-2" />
          Assign Task
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign Task</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          {projectTitle && (
            <div>
              <Label className="text-sm font-medium text-muted-foreground">Project</Label>
              <p className="text-sm font-semibold mt-1">{projectTitle}</p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="user">Assign to</Label>
            <Select value={assignedUser} onValueChange={setAssignedUser}>
              <SelectTrigger id="user">
                <SelectValue placeholder="Select team member" />
              </SelectTrigger>
              <SelectContent>
                {teamMembers.map(user => (
                  <SelectItem key={user.id} value={user.id}>
                    {user.name} - {user.department}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="priority" className="flex items-center gap-2">
              <Flag className="h-4 w-4" />
              Priority
            </Label>
            <Select value={priority} onValueChange={setPriority}>
              <SelectTrigger id="priority">
                <SelectValue placeholder="Set priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="deadline" className="flex items-center gap-2">
              <CalendarIcon className="h-4 w-4" />
              Deadline
            </Label>
            <Input
              id="deadline"
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </div>

          <Button onClick={handleAssign} className="w-full" disabled={!assignedUser}>
            <UserPlus className="h-4 w-4 mr-2" />
            Assign Task
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
