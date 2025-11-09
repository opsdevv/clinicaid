export type TaskStatus = 'todo' | 'in-progress' | 'ready-for-review' | 'completed' | 'revision-needed';

export interface Task {
  id: string;
  projectId: string;
  projectTitle: string;
  title: string;
  description: string;
  assignedTo: string;
  assignedBy: string;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  deadline: string;
  createdDate: string;
  completedDate?: string;
  estimatedHours: number;
  actualHours?: number;
  deliverables: Deliverable[];
  feedback?: string[];
  revisionCount: number;
}

export interface Deliverable {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: string;
  uploadDate: string;
  version: number;
  url: string;
  status: 'pending' | 'approved' | 'rejected';
}

export const mockTasks: Task[] = [
  {
    id: 'task-001',
    projectId: 'proj-001',
    projectTitle: 'Q1 Marketing Campaign',
    title: 'Design social media graphics set',
    description: 'Create 15 Instagram post templates and 10 story templates following brand guidelines.',
    assignedTo: 'tm-1',
    assignedBy: 'cs-1',
    status: 'in-progress',
    priority: 'high',
    deadline: '2024-01-15',
    createdDate: '2024-01-02',
    estimatedHours: 16,
    actualHours: 10,
    deliverables: [
      {
        id: 'del-001',
        fileName: 'instagram-posts-v1.zip',
        fileType: 'zip',
        fileSize: '45.2 MB',
        uploadDate: '2024-01-10',
        version: 1,
        url: '/files/instagram-posts-v1.zip',
        status: 'pending'
      }
    ],
    feedback: [],
    revisionCount: 0
  },
  {
    id: 'task-002',
    projectId: 'proj-001',
    projectTitle: 'Q1 Marketing Campaign',
    title: 'Write email campaign copy',
    description: 'Draft copy for 5-email drip campaign targeting new customers.',
    assignedTo: 'tm-3',
    assignedBy: 'cs-1',
    status: 'ready-for-review',
    priority: 'high',
    deadline: '2024-01-16',
    createdDate: '2024-01-03',
    estimatedHours: 8,
    actualHours: 7,
    deliverables: [
      {
        id: 'del-002',
        fileName: 'email-campaign-copy.docx',
        fileType: 'docx',
        fileSize: '156 KB',
        uploadDate: '2024-01-11',
        version: 2,
        url: '/files/email-campaign-copy.docx',
        status: 'pending'
      }
    ],
    feedback: ['Great work on email 1 and 2. Email 3 needs stronger CTA.'],
    revisionCount: 1
  },
  {
    id: 'task-003',
    projectId: 'proj-002',
    projectTitle: 'Brand Identity Refresh',
    title: 'Create logo variations',
    description: 'Develop 5 logo variations for different use cases (horizontal, vertical, icon-only, etc.)',
    assignedTo: 'tm-2',
    assignedBy: 'cs-2',
    status: 'completed',
    priority: 'medium',
    deadline: '2024-01-10',
    createdDate: '2023-12-16',
    completedDate: '2024-01-09',
    estimatedHours: 12,
    actualHours: 14,
    deliverables: [
      {
        id: 'del-003',
        fileName: 'logo-variations-final.ai',
        fileType: 'ai',
        fileSize: '28.5 MB',
        uploadDate: '2024-01-09',
        version: 3,
        url: '/files/logo-variations-final.ai',
        status: 'approved'
      }
    ],
    feedback: [
      'Version 1 looks good but needs more contrast',
      'Version 2 approved! Please prepare finals.'
    ],
    revisionCount: 2
  },
  {
    id: 'task-004',
    projectId: 'proj-003',
    projectTitle: 'Environmental Impact Video',
    title: 'Animate impact statistics',
    description: 'Create 30-second animated sequence showing environmental impact data.',
    assignedTo: 'tm-4',
    assignedBy: 'cs-1',
    status: 'completed',
    priority: 'high',
    deadline: '2024-01-12',
    createdDate: '2023-12-21',
    completedDate: '2024-01-11',
    estimatedHours: 20,
    actualHours: 22,
    deliverables: [
      {
        id: 'del-004',
        fileName: 'impact-animation-v2.mp4',
        fileType: 'mp4',
        fileSize: '125 MB',
        uploadDate: '2024-01-11',
        version: 2,
        url: '/files/impact-animation-v2.mp4',
        status: 'approved'
      }
    ],
    feedback: ['Minor timing adjustments needed on transitions'],
    revisionCount: 1
  },
  {
    id: 'task-005',
    projectId: 'proj-004',
    projectTitle: 'Website Copy Update',
    title: 'Rewrite homepage content',
    description: 'Update homepage copy to improve SEO and conversion messaging.',
    assignedTo: 'tm-3',
    assignedBy: 'cs-2',
    status: 'completed',
    priority: 'medium',
    deadline: '2024-01-15',
    createdDate: '2024-01-05',
    completedDate: '2024-01-14',
    estimatedHours: 6,
    actualHours: 5,
    deliverables: [
      {
        id: 'del-005',
        fileName: 'homepage-copy-final.docx',
        fileType: 'docx',
        fileSize: '89 KB',
        uploadDate: '2024-01-14',
        version: 1,
        url: '/files/homepage-copy-final.docx',
        status: 'approved'
      }
    ],
    feedback: [],
    revisionCount: 0
  },
  {
    id: 'task-006',
    projectId: 'proj-005',
    projectTitle: 'Social Media Content Calendar',
    title: 'Create Instagram content',
    description: 'Design 15 Instagram posts and write captions for January content calendar.',
    assignedTo: 'tm-1',
    assignedBy: 'cs-1',
    status: 'in-progress',
    priority: 'medium',
    deadline: '2024-01-18',
    createdDate: '2024-01-06',
    estimatedHours: 10,
    actualHours: 6,
    deliverables: [],
    feedback: [],
    revisionCount: 0
  },
  {
    id: 'task-007',
    projectId: 'proj-007',
    projectTitle: 'Product Photography',
    title: 'Product photo editing',
    description: 'Edit and retouch 50 product photos for e-commerce site.',
    assignedTo: 'tm-2',
    assignedBy: 'cs-2',
    status: 'in-progress',
    priority: 'urgent',
    deadline: '2024-01-11',
    createdDate: '2024-01-04',
    estimatedHours: 15,
    actualHours: 8,
    deliverables: [
      {
        id: 'del-006',
        fileName: 'product-photos-batch1.zip',
        fileType: 'zip',
        fileSize: '234 MB',
        uploadDate: '2024-01-09',
        version: 1,
        url: '/files/product-photos-batch1.zip',
        status: 'pending'
      }
    ],
    feedback: ['First 20 images look great! Continue with remaining.'],
    revisionCount: 0
  },
  {
    id: 'task-008',
    projectId: 'proj-009',
    projectTitle: 'Annual Report Design',
    title: 'Design report cover and intro pages',
    description: 'Create cover design and first 5 pages of annual report.',
    assignedTo: 'tm-1',
    assignedBy: 'cs-2',
    status: 'ready-for-review',
    priority: 'high',
    deadline: '2024-01-20',
    createdDate: '2024-01-04',
    estimatedHours: 12,
    actualHours: 11,
    deliverables: [
      {
        id: 'del-007',
        fileName: 'annual-report-intro.pdf',
        fileType: 'pdf',
        fileSize: '18.7 MB',
        uploadDate: '2024-01-12',
        version: 1,
        url: '/files/annual-report-intro.pdf',
        status: 'pending'
      }
    ],
    feedback: [],
    revisionCount: 0
  },
  {
    id: 'task-009',
    projectId: 'proj-010',
    projectTitle: 'LinkedIn Ad Campaign',
    title: 'Write LinkedIn ad copy',
    description: 'Create compelling ad copy for 5 LinkedIn ad variations.',
    assignedTo: 'tm-3',
    assignedBy: 'cs-2',
    status: 'todo',
    priority: 'high',
    deadline: '2024-01-22',
    createdDate: '2024-01-08',
    estimatedHours: 4,
    deliverables: [],
    feedback: [],
    revisionCount: 0
  },
  {
    id: 'task-010',
    projectId: 'proj-006',
    projectTitle: 'Email Newsletter Template',
    title: 'Design email template',
    description: 'Create responsive HTML email newsletter template with modular sections.',
    assignedTo: 'tm-1',
    assignedBy: 'cs-1',
    status: 'todo',
    priority: 'low',
    deadline: '2024-01-28',
    createdDate: '2024-01-08',
    estimatedHours: 8,
    deliverables: [],
    feedback: [],
    revisionCount: 0
  }
];
