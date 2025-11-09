export type UserRole = 'admin' | 'client-services' | 'team-member' | 'digital' | 'client';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  efficiencyScore?: number;
  activeProjects?: number;
  completedTasks?: number;
  onTimeDelivery?: number;
}

export const mockUsers: User[] = [
  // Admin
  {
    id: 'admin-1',
    name: 'Sarah Thompson',
    email: 'sarah.thompson@agency.com',
    role: 'admin',
    department: 'Management',
    efficiencyScore: 98,
    activeProjects: 0,
    completedTasks: 450,
    onTimeDelivery: 97
  },
  
  // Client Services
  {
    id: 'cs-1',
    name: 'Michael Chen',
    email: 'michael.chen@agency.com',
    role: 'client-services',
    department: 'Account Management',
    efficiencyScore: 94,
    activeProjects: 12,
    completedTasks: 156,
    onTimeDelivery: 92
  },
  {
    id: 'cs-2',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@agency.com',
    role: 'client-services',
    department: 'Account Management',
    efficiencyScore: 91,
    activeProjects: 8,
    completedTasks: 132,
    onTimeDelivery: 90
  },
  
  // Team Members - Design
  {
    id: 'tm-1',
    name: 'David Kim',
    email: 'david.kim@agency.com',
    role: 'team-member',
    department: 'Design',
    efficiencyScore: 89,
    activeProjects: 5,
    completedTasks: 98,
    onTimeDelivery: 88
  },
  {
    id: 'tm-2',
    name: 'Jessica Martinez',
    email: 'jessica.martinez@agency.com',
    role: 'team-member',
    department: 'Design',
    efficiencyScore: 92,
    activeProjects: 6,
    completedTasks: 115,
    onTimeDelivery: 91
  },
  
  // Team Members - Copy
  {
    id: 'tm-3',
    name: 'Alex Johnson',
    email: 'alex.johnson@agency.com',
    role: 'team-member',
    department: 'Copy',
    efficiencyScore: 87,
    activeProjects: 4,
    completedTasks: 89,
    onTimeDelivery: 85
  },
  
  // Team Members - Motion
  {
    id: 'tm-4',
    name: 'Sophia Lee',
    email: 'sophia.lee@agency.com',
    role: 'team-member',
    department: 'Motion',
    efficiencyScore: 93,
    activeProjects: 3,
    completedTasks: 76,
    onTimeDelivery: 94
  },
  
  // Digital Users
  {
    id: 'digital-1',
    name: 'Ryan O\'Connor',
    email: 'ryan.oconnor@agency.com',
    role: 'digital',
    department: 'Digital Marketing',
    efficiencyScore: 90,
    activeProjects: 15,
    completedTasks: 234,
    onTimeDelivery: 89
  },
  {
    id: 'digital-2',
    name: 'Lisa Wang',
    email: 'lisa.wang@agency.com',
    role: 'digital',
    department: 'Digital Marketing',
    efficiencyScore: 88,
    activeProjects: 12,
    completedTasks: 198,
    onTimeDelivery: 87
  },
  
  // Clients
  {
    id: 'client-1',
    name: 'John Smith',
    email: 'john.smith@techcorp.com',
    role: 'client',
    department: 'TechCorp Inc.'
  },
  {
    id: 'client-2',
    name: 'Amanda Foster',
    email: 'amanda.foster@fashionhub.com',
    role: 'client',
    department: 'Fashion Hub'
  },
  {
    id: 'client-3',
    name: 'Carlos Mendez',
    email: 'carlos.mendez@greenearth.org',
    role: 'client',
    department: 'Green Earth'
  }
];
