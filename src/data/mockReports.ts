export interface DashboardStats {
  totalClients: number;
  activeClients: number;
  totalUsers: number;
  activeProjects: number;
  completedProjects: number;
  overdueProjects: number;
  totalTasks: number;
  completedTasks: number;
  onTimeTasks: number;
  averageTurnaround: number;
  teamEfficiency: number;
}

export interface WorkloadDistribution {
  department: string;
  activeTasks: number;
  completedTasks: number;
  utilizationRate: number;
}

export interface PerformanceMetric {
  userId: string;
  userName: string;
  department: string;
  tasksCompleted: number;
  onTimeDelivery: number;
  averageRevisions: number;
  efficiencyScore: number;
}

export interface ClientReport {
  clientId: string;
  clientName: string;
  period: string;
  projectsCompleted: number;
  projectsOngoing: number;
  averageTurnaround: number;
  onTimeDelivery: number;
  totalBudget: number;
  summary: string;
}

export const mockDashboardStats: DashboardStats = {
  totalClients: 6,
  activeClients: 5,
  totalUsers: 12,
  activeProjects: 8,
  completedProjects: 2,
  overdueProjects: 1,
  totalTasks: 45,
  completedTasks: 28,
  onTimeTasks: 24,
  averageTurnaround: 2.4,
  teamEfficiency: 91
};

export const mockWorkloadDistribution: WorkloadDistribution[] = [
  {
    department: 'Design',
    activeTasks: 12,
    completedTasks: 45,
    utilizationRate: 85
  },
  {
    department: 'Copy',
    activeTasks: 5,
    completedTasks: 28,
    utilizationRate: 72
  },
  {
    department: 'Motion',
    activeTasks: 4,
    completedTasks: 18,
    utilizationRate: 68
  },
  {
    department: 'Digital Marketing',
    activeTasks: 8,
    completedTasks: 52,
    utilizationRate: 90
  },
  {
    department: 'Account Management',
    activeTasks: 15,
    completedTasks: 67,
    utilizationRate: 78
  }
];

export const mockPerformanceMetrics: PerformanceMetric[] = [
  {
    userId: 'tm-1',
    userName: 'David Kim',
    department: 'Design',
    tasksCompleted: 98,
    onTimeDelivery: 88,
    averageRevisions: 1.8,
    efficiencyScore: 89
  },
  {
    userId: 'tm-2',
    userName: 'Jessica Martinez',
    department: 'Design',
    tasksCompleted: 115,
    onTimeDelivery: 91,
    averageRevisions: 1.5,
    efficiencyScore: 92
  },
  {
    userId: 'tm-3',
    userName: 'Alex Johnson',
    department: 'Copy',
    tasksCompleted: 89,
    onTimeDelivery: 85,
    averageRevisions: 2.1,
    efficiencyScore: 87
  },
  {
    userId: 'tm-4',
    userName: 'Sophia Lee',
    department: 'Motion',
    tasksCompleted: 76,
    onTimeDelivery: 94,
    averageRevisions: 1.2,
    efficiencyScore: 93
  },
  {
    userId: 'digital-1',
    userName: 'Ryan O\'Connor',
    department: 'Digital Marketing',
    tasksCompleted: 234,
    onTimeDelivery: 89,
    averageRevisions: 1.4,
    efficiencyScore: 90
  },
  {
    userId: 'digital-2',
    userName: 'Lisa Wang',
    department: 'Digital Marketing',
    tasksCompleted: 198,
    onTimeDelivery: 87,
    averageRevisions: 1.6,
    efficiencyScore: 88
  }
];

export const mockClientReports: ClientReport[] = [
  {
    clientId: 'client-001',
    clientName: 'TechCorp Inc.',
    period: 'Last 30 days',
    projectsCompleted: 3,
    projectsOngoing: 5,
    averageTurnaround: 2.1,
    onTimeDelivery: 92,
    totalBudget: 78000,
    summary: 'TechCorp completed 3 of 8 total projects this month. Average response time: 3 hours. On-time delivery improved by 12% vs last month. Q1 Marketing Campaign is progressing well at 65% completion.'
  },
  {
    clientId: 'client-002',
    clientName: 'Fashion Hub',
    period: 'Last 30 days',
    projectsCompleted: 2,
    projectsOngoing: 3,
    averageTurnaround: 2.8,
    onTimeDelivery: 88,
    totalBudget: 52000,
    summary: 'Fashion Hub completed 2 projects including Instagram Reels Series. Brand Identity Refresh is in final review stage. Response time averaging 4.5 hours. Photo shoot project experiencing minor delay but within acceptable range.'
  },
  {
    clientId: 'client-003',
    clientName: 'Green Earth',
    period: 'Last 30 days',
    projectsCompleted: 1,
    projectsOngoing: 2,
    averageTurnaround: 1.9,
    onTimeDelivery: 95,
    totalBudget: 24000,
    summary: 'Green Earth shows excellent collaboration with 95% on-time delivery. Environmental Impact Video delivered ahead of schedule. Client feedback response time under 2 hours. Strong partnership with minimal revision requests.'
  },
  {
    clientId: 'client-004',
    clientName: 'FinanceFirst',
    period: 'Last 30 days',
    projectsCompleted: 1,
    projectsOngoing: 4,
    averageTurnaround: 2.3,
    onTimeDelivery: 90,
    totalBudget: 56000,
    summary: 'FinanceFirst has 4 active projects with strong progress across all. Website copy update completed with zero revisions. Annual Report Design at 40% with investor presentation in urgent status. LinkedIn campaign performing well.'
  }
];

export const mockAIInsights = [
  'Design team turnaround time improved by 15% this week compared to last month average.',
  'Client TechCorp Inc. shows consistently fast approval times (avg 3 hours), indicating strong collaboration.',
  'Motion department has lowest revision rate (1.2 avg) - consider sharing their workflow best practices.',
  'Urgent priority tasks are being completed 8% faster than medium priority, suggesting good prioritization.',
  '3 clients have pending approvals for over 48 hours - consider follow-up reminders.',
  'Digital Marketing team has 90% utilization rate, highest across all departments.',
  'Friday task completion rate is 23% lower - consider redistributing deadline assignments.',
  'Jessica Martinez has highest efficiency score (92) with 91% on-time delivery rate.'
];
