export type NotificationType = 'overdue' | 'deadline' | 'unassigned' | 'approval' | 'feedback' | 'performance' | 'system';
export type NotificationPriority = 'low' | 'medium' | 'high';

export interface Notification {
  id: string;
  type: NotificationType;
  priority: NotificationPriority;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
  relatedTo?: {
    type: 'project' | 'task' | 'brief' | 'client';
    id: string;
    name: string;
  };
}

export const mockNotifications: Notification[] = [
  {
    id: 'notif-001',
    type: 'overdue',
    priority: 'high',
    title: 'Task Overdue',
    message: 'Product Photography task is 1 day overdue. Assigned to Jessica Martinez.',
    timestamp: '2024-01-09 09:00',
    read: false,
    actionUrl: '/tasks/task-007',
    relatedTo: {
      type: 'task',
      id: 'task-007',
      name: 'Product photo editing'
    }
  },
  {
    id: 'notif-002',
    type: 'unassigned',
    priority: 'high',
    title: '2 New Briefs Unassigned',
    message: 'Valentine\'s Day Campaign and Trade Show Booth Design briefs are awaiting assignment.',
    timestamp: '2024-01-09 08:30',
    read: false,
    actionUrl: '/briefs'
  },
  {
    id: 'notif-003',
    type: 'approval',
    priority: 'medium',
    title: 'Client Approval Pending',
    message: 'Fashion Hub has 3 pending approvals. Average wait time: 2 days.',
    timestamp: '2024-01-09 07:45',
    read: false,
    actionUrl: '/clients/client-002',
    relatedTo: {
      type: 'client',
      id: 'client-002',
      name: 'Fashion Hub'
    }
  },
  {
    id: 'notif-004',
    type: 'deadline',
    priority: 'high',
    title: 'Deadline Approaching',
    message: 'Environmental Impact Video is due in 3 days. Currently in client review.',
    timestamp: '2024-01-09 10:15',
    read: true,
    actionUrl: '/projects/proj-003',
    relatedTo: {
      type: 'project',
      id: 'proj-003',
      name: 'Environmental Impact Video'
    }
  },
  {
    id: 'notif-005',
    type: 'feedback',
    priority: 'medium',
    title: 'New Feedback Received',
    message: 'Client provided feedback on Brand Identity Refresh. 1 revision requested.',
    timestamp: '2024-01-08 16:20',
    read: true,
    actionUrl: '/projects/proj-002',
    relatedTo: {
      type: 'project',
      id: 'proj-002',
      name: 'Brand Identity Refresh'
    }
  },
  {
    id: 'notif-006',
    type: 'performance',
    priority: 'low',
    title: 'Weekly Performance Update',
    message: 'Design team turnaround time improved by 15% this week. Great work!',
    timestamp: '2024-01-08 09:00',
    read: true
  },
  {
    id: 'notif-007',
    type: 'deadline',
    priority: 'medium',
    title: 'Task Due Tomorrow',
    message: 'Email campaign copy review is due tomorrow at 5 PM.',
    timestamp: '2024-01-09 11:00',
    read: false,
    actionUrl: '/tasks/task-002',
    relatedTo: {
      type: 'task',
      id: 'task-002',
      name: 'Write email campaign copy'
    }
  },
  {
    id: 'notif-008',
    type: 'system',
    priority: 'low',
    title: 'System Update',
    message: 'OneDrive integration is now available. Connect your account in Settings.',
    timestamp: '2024-01-08 14:00',
    read: true,
    actionUrl: '/settings/integrations'
  },
  {
    id: 'notif-009',
    type: 'approval',
    priority: 'medium',
    title: 'Work Ready for Review',
    message: 'David Kim marked "Design social media graphics set" as ready for review.',
    timestamp: '2024-01-09 13:30',
    read: false,
    actionUrl: '/tasks/task-001',
    relatedTo: {
      type: 'task',
      id: 'task-001',
      name: 'Design social media graphics set'
    }
  },
  {
    id: 'notif-010',
    type: 'performance',
    priority: 'low',
    title: 'Efficiency Score Updated',
    message: 'Your efficiency score increased to 89. Keep up the great work!',
    timestamp: '2024-01-09 06:00',
    read: true
  }
];
