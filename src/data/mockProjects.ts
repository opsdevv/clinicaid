export type ProjectStatus = 
  | 'briefed' 
  | 'assigned' 
  | 'in-progress' 
  | 'review' 
  | 'sent-to-client' 
  | 'awaiting-feedback' 
  | 'approved' 
  | 'complete'
  | 'on-hold';

export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export interface Project {
  id: string;
  title: string;
  description: string;
  clientId: string;
  clientName: string;
  status: ProjectStatus;
  priority: Priority;
  assignedTo: string[];
  accountManager: string;
  deadline: string;
  createdDate: string;
  completedDate?: string;
  department: string;
  budget?: number;
  progress: number;
  revisionCount: number;
  attachments?: string[];
  tags?: string[];
}

export const mockProjects: Project[] = [
  {
    id: 'proj-001',
    title: 'Q1 Marketing Campaign',
    description: 'Comprehensive digital marketing campaign for product launch including social media, email marketing, and landing pages.',
    clientId: 'client-001',
    clientName: 'TechCorp Inc.',
    status: 'in-progress',
    priority: 'high',
    assignedTo: ['tm-1', 'tm-3', 'digital-1'],
    accountManager: 'Michael Chen',
    deadline: '2024-01-25',
    createdDate: '2024-01-02',
    department: 'Design',
    budget: 25000,
    progress: 65,
    revisionCount: 2,
    tags: ['campaign', 'digital', 'social-media']
  },
  {
    id: 'proj-002',
    title: 'Brand Identity Refresh',
    description: 'Update brand guidelines, logo variations, and visual identity system for modern look.',
    clientId: 'client-002',
    clientName: 'Fashion Hub',
    status: 'review',
    priority: 'medium',
    assignedTo: ['tm-1', 'tm-2'],
    accountManager: 'Emily Rodriguez',
    deadline: '2024-01-20',
    createdDate: '2023-12-15',
    department: 'Design',
    budget: 18000,
    progress: 85,
    revisionCount: 3,
    tags: ['branding', 'design']
  },
  {
    id: 'proj-003',
    title: 'Environmental Impact Video',
    description: '90-second motion graphics video showcasing sustainability initiatives and impact metrics.',
    clientId: 'client-003',
    clientName: 'Green Earth',
    status: 'sent-to-client',
    priority: 'high',
    assignedTo: ['tm-4'],
    accountManager: 'Michael Chen',
    deadline: '2024-01-15',
    createdDate: '2023-12-20',
    department: 'Motion',
    budget: 12000,
    progress: 95,
    revisionCount: 1,
    tags: ['video', 'motion', 'sustainability']
  },
  {
    id: 'proj-004',
    title: 'Website Copy Update',
    description: 'Rewrite homepage and service pages to improve SEO and conversion rates.',
    clientId: 'client-004',
    clientName: 'FinanceFirst',
    status: 'awaiting-feedback',
    priority: 'medium',
    assignedTo: ['tm-3'],
    accountManager: 'Emily Rodriguez',
    deadline: '2024-01-18',
    createdDate: '2024-01-05',
    department: 'Copy',
    budget: 8000,
    progress: 100,
    revisionCount: 0,
    tags: ['copy', 'website', 'seo']
  },
  {
    id: 'proj-005',
    title: 'Social Media Content Calendar',
    description: 'Create and schedule 30 days of social media posts across Instagram, Facebook, and LinkedIn.',
    clientId: 'client-001',
    clientName: 'TechCorp Inc.',
    status: 'in-progress',
    priority: 'medium',
    assignedTo: ['digital-1', 'tm-1'],
    accountManager: 'Michael Chen',
    deadline: '2024-01-22',
    createdDate: '2024-01-06',
    department: 'Digital Marketing',
    budget: 6000,
    progress: 45,
    revisionCount: 1,
    tags: ['social-media', 'content', 'digital']
  },
  {
    id: 'proj-006',
    title: 'Email Newsletter Template',
    description: 'Design and code responsive email newsletter template with modular sections.',
    clientId: 'client-005',
    clientName: 'HealthPlus',
    status: 'briefed',
    priority: 'low',
    assignedTo: [],
    accountManager: 'Michael Chen',
    deadline: '2024-02-01',
    createdDate: '2024-01-08',
    department: 'Design',
    budget: 4500,
    progress: 0,
    revisionCount: 0,
    tags: ['email', 'design', 'template']
  },
  {
    id: 'proj-007',
    title: 'Product Photography',
    description: 'Photo shoot and editing for 50 product images for e-commerce site.',
    clientId: 'client-002',
    clientName: 'Fashion Hub',
    status: 'assigned',
    priority: 'urgent',
    assignedTo: ['tm-2'],
    accountManager: 'Emily Rodriguez',
    deadline: '2024-01-12',
    createdDate: '2024-01-03',
    department: 'Design',
    budget: 15000,
    progress: 30,
    revisionCount: 0,
    tags: ['photography', 'product', 'ecommerce']
  },
  {
    id: 'proj-008',
    title: 'Instagram Reels Series',
    description: 'Create 10 short-form video reels for Instagram highlighting key product features.',
    clientId: 'client-002',
    clientName: 'Fashion Hub',
    status: 'approved',
    priority: 'medium',
    assignedTo: ['tm-4', 'digital-2'],
    accountManager: 'Emily Rodriguez',
    deadline: '2024-01-10',
    createdDate: '2023-12-28',
    completedDate: '2024-01-09',
    department: 'Motion',
    budget: 9000,
    progress: 100,
    revisionCount: 2,
    tags: ['video', 'social-media', 'reels']
  },
  {
    id: 'proj-009',
    title: 'Annual Report Design',
    description: 'Design 40-page annual report with infographics, charts, and custom illustrations.',
    clientId: 'client-004',
    clientName: 'FinanceFirst',
    status: 'in-progress',
    priority: 'high',
    assignedTo: ['tm-1', 'tm-2'],
    accountManager: 'Emily Rodriguez',
    deadline: '2024-01-30',
    createdDate: '2024-01-04',
    department: 'Design',
    budget: 22000,
    progress: 40,
    revisionCount: 1,
    tags: ['design', 'report', 'infographics']
  },
  {
    id: 'proj-010',
    title: 'LinkedIn Ad Campaign',
    description: 'Create and manage LinkedIn advertising campaign targeting B2B decision makers.',
    clientId: 'client-004',
    clientName: 'FinanceFirst',
    status: 'in-progress',
    priority: 'high',
    assignedTo: ['digital-1', 'tm-3'],
    accountManager: 'Emily Rodriguez',
    deadline: '2024-01-28',
    createdDate: '2024-01-05',
    department: 'Digital Marketing',
    budget: 18000,
    progress: 55,
    revisionCount: 0,
    tags: ['advertising', 'linkedin', 'b2b']
  }
];
