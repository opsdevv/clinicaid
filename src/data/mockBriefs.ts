export type BriefStatus = 'unassigned' | 'assigned' | 'in-progress' | 'completed';

export interface Brief {
  id: string;
  title: string;
  description: string;
  clientId: string;
  clientName: string;
  submittedBy: string;
  submittedDate: string;
  deadline: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: BriefStatus;
  attachments?: BriefAttachment[];
  assignedTo?: string[];
  projectId?: string;
  category: string;
}

export interface BriefAttachment {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: string;
  url: string;
}

export const mockBriefs: Brief[] = [
  {
    id: 'brief-001',
    title: 'Valentine\'s Day Campaign',
    description: 'Need a complete Valentine\'s Day marketing campaign including social media posts, email templates, and banner ads. Should convey romance and exclusivity while highlighting our premium product line.',
    clientId: 'client-002',
    clientName: 'Fashion Hub',
    submittedBy: 'Amanda Foster',
    submittedDate: '2024-01-09',
    deadline: '2024-02-10',
    priority: 'high',
    status: 'unassigned',
    category: 'Marketing Campaign',
    attachments: [
      {
        id: 'att-001',
        fileName: 'brand-guidelines.pdf',
        fileType: 'pdf',
        fileSize: '2.4 MB',
        url: '/files/brand-guidelines.pdf'
      },
      {
        id: 'att-002',
        fileName: 'product-photos.zip',
        fileType: 'zip',
        fileSize: '125 MB',
        url: '/files/product-photos.zip'
      }
    ]
  },
  {
    id: 'brief-002',
    title: 'Investor Presentation Deck',
    description: 'Create a professional 20-slide investor presentation deck showcasing Q4 financial results, 2024 projections, and growth strategy. Should include data visualizations and infographics.',
    clientId: 'client-004',
    clientName: 'FinanceFirst',
    submittedBy: 'Rachel Kim',
    submittedDate: '2024-01-08',
    deadline: '2024-01-22',
    priority: 'urgent',
    status: 'assigned',
    assignedTo: ['tm-1', 'tm-2'],
    category: 'Presentation',
    attachments: [
      {
        id: 'att-003',
        fileName: 'financial-data.xlsx',
        fileType: 'xlsx',
        fileSize: '456 KB',
        url: '/files/financial-data.xlsx'
      }
    ]
  },
  {
    id: 'brief-003',
    title: 'Mobile App UI Redesign',
    description: 'Redesign the user interface for our health tracking mobile app. Focus on improving user experience, accessibility, and modern visual design. Need mockups for 10 key screens.',
    clientId: 'client-005',
    clientName: 'HealthPlus',
    submittedBy: 'Dr. Maria Garcia',
    submittedDate: '2024-01-07',
    deadline: '2024-02-15',
    priority: 'medium',
    status: 'assigned',
    assignedTo: ['tm-2'],
    category: 'UI/UX Design',
    attachments: [
      {
        id: 'att-004',
        fileName: 'current-app-screens.zip',
        fileType: 'zip',
        fileSize: '18.3 MB',
        url: '/files/current-app-screens.zip'
      },
      {
        id: 'att-005',
        fileName: 'user-research.pdf',
        fileType: 'pdf',
        fileSize: '3.7 MB',
        url: '/files/user-research.pdf'
      }
    ]
  },
  {
    id: 'brief-004',
    title: 'Sustainability Report Video',
    description: '2-minute animated explainer video highlighting our company\'s sustainability achievements and goals for 2024. Should be shareable on social media and suitable for our website.',
    clientId: 'client-003',
    clientName: 'Green Earth',
    submittedBy: 'Carlos Mendez',
    submittedDate: '2024-01-09',
    deadline: '2024-02-05',
    priority: 'medium',
    status: 'unassigned',
    category: 'Video Production',
    attachments: [
      {
        id: 'att-006',
        fileName: 'sustainability-data.docx',
        fileType: 'docx',
        fileSize: '234 KB',
        url: '/files/sustainability-data.docx'
      }
    ]
  },
  {
    id: 'brief-005',
    title: 'Product Launch Landing Page',
    description: 'Design and develop a high-converting landing page for our new SaaS product launch. Include hero section, features, pricing, testimonials, and sign-up form. Must be mobile responsive.',
    clientId: 'client-001',
    clientName: 'TechCorp Inc.',
    submittedBy: 'John Smith',
    submittedDate: '2024-01-08',
    deadline: '2024-01-30',
    priority: 'high',
    status: 'in-progress',
    assignedTo: ['tm-1', 'tm-3'],
    projectId: 'proj-001',
    category: 'Web Design',
    attachments: [
      {
        id: 'att-007',
        fileName: 'wireframes.pdf',
        fileType: 'pdf',
        fileSize: '1.8 MB',
        url: '/files/wireframes.pdf'
      },
      {
        id: 'att-008',
        fileName: 'product-features.docx',
        fileType: 'docx',
        fileSize: '167 KB',
        url: '/files/product-features.docx'
      }
    ]
  },
  {
    id: 'brief-006',
    title: 'Trade Show Booth Design',
    description: 'Create visual designs for our 10x10 trade show booth including banners, signage, and promotional materials. Event is in March so need finals by end of January.',
    clientId: 'client-001',
    clientName: 'TechCorp Inc.',
    submittedBy: 'John Smith',
    submittedDate: '2024-01-09',
    deadline: '2024-01-31',
    priority: 'medium',
    status: 'unassigned',
    category: 'Event Design',
    attachments: []
  }
];
