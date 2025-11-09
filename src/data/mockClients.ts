export interface Client {
  id: string;
  name: string;
  industry: string;
  contactPerson: string;
  email: string;
  phone: string;
  activeProjects: number;
  completedProjects: number;
  totalSpent: number;
  status: 'active' | 'inactive' | 'pending';
  logo?: string;
  accountManager: string;
  joinedDate: string;
  lastActivity: string;
}

export const mockClients: Client[] = [
  {
    id: 'client-001',
    name: 'TechCorp Inc.',
    industry: 'Technology',
    contactPerson: 'John Smith',
    email: 'john.smith@techcorp.com',
    phone: '+1 (555) 123-4567',
    activeProjects: 5,
    completedProjects: 23,
    totalSpent: 125000,
    status: 'active',
    accountManager: 'Michael Chen',
    joinedDate: '2023-01-15',
    lastActivity: '2024-01-08'
  },
  {
    id: 'client-002',
    name: 'Fashion Hub',
    industry: 'Fashion & Retail',
    contactPerson: 'Amanda Foster',
    email: 'amanda.foster@fashionhub.com',
    phone: '+1 (555) 234-5678',
    activeProjects: 3,
    completedProjects: 18,
    totalSpent: 89000,
    status: 'active',
    accountManager: 'Emily Rodriguez',
    joinedDate: '2023-03-22',
    lastActivity: '2024-01-07'
  },
  {
    id: 'client-003',
    name: 'Green Earth',
    industry: 'Environmental',
    contactPerson: 'Carlos Mendez',
    email: 'carlos.mendez@greenearth.org',
    phone: '+1 (555) 345-6789',
    activeProjects: 2,
    completedProjects: 12,
    totalSpent: 56000,
    status: 'active',
    accountManager: 'Michael Chen',
    joinedDate: '2023-06-10',
    lastActivity: '2024-01-06'
  },
  {
    id: 'client-004',
    name: 'FinanceFirst',
    industry: 'Financial Services',
    contactPerson: 'Rachel Kim',
    email: 'rachel.kim@financefirst.com',
    phone: '+1 (555) 456-7890',
    activeProjects: 4,
    completedProjects: 15,
    totalSpent: 98000,
    status: 'active',
    accountManager: 'Emily Rodriguez',
    joinedDate: '2023-04-05',
    lastActivity: '2024-01-08'
  },
  {
    id: 'client-005',
    name: 'HealthPlus',
    industry: 'Healthcare',
    contactPerson: 'Dr. Maria Garcia',
    email: 'maria.garcia@healthplus.com',
    phone: '+1 (555) 567-8901',
    activeProjects: 1,
    completedProjects: 8,
    totalSpent: 42000,
    status: 'active',
    accountManager: 'Michael Chen',
    joinedDate: '2023-08-12',
    lastActivity: '2024-01-05'
  },
  {
    id: 'client-006',
    name: 'FoodieWorld',
    industry: 'Food & Beverage',
    contactPerson: 'Tom Anderson',
    email: 'tom.anderson@foodieworld.com',
    phone: '+1 (555) 678-9012',
    activeProjects: 0,
    completedProjects: 5,
    totalSpent: 25000,
    status: 'inactive',
    accountManager: 'Emily Rodriguez',
    joinedDate: '2023-09-20',
    lastActivity: '2023-11-30'
  }
];
