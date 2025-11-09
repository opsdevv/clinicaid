export type SocialPlatform = 'facebook' | 'instagram' | 'linkedin' | 'twitter' | 'tiktok';
export type PostStatus = 'draft' | 'scheduled' | 'published' | 'failed';

export interface SocialAccount {
  id: string;
  clientId: string;
  clientName: string;
  platform: SocialPlatform;
  accountName: string;
  accountHandle: string;
  followers: number;
  isConnected: boolean;
  lastSync: string;
}

export interface SocialPost {
  id: string;
  accountId: string;
  platform: SocialPlatform;
  clientName: string;
  content: string;
  media?: string[];
  scheduledDate: string;
  publishedDate?: string;
  status: PostStatus;
  campaignId?: string;
  metrics?: PostMetrics;
  createdBy: string;
}

export interface PostMetrics {
  impressions: number;
  reach: number;
  engagement: number;
  likes: number;
  comments: number;
  shares: number;
  clicks: number;
  ctr: number;
}

export interface CampaignInsight {
  id: string;
  clientId: string;
  clientName: string;
  period: string;
  platform: SocialPlatform;
  insight: string;
  type: 'success' | 'opportunity' | 'warning';
  generatedDate: string;
}

export const mockSocialAccounts: SocialAccount[] = [
  {
    id: 'acc-001',
    clientId: 'client-002',
    clientName: 'Fashion Hub',
    platform: 'instagram',
    accountName: 'Fashion Hub Official',
    accountHandle: '@fashionhub',
    followers: 125000,
    isConnected: true,
    lastSync: '2024-01-09 10:30'
  },
  {
    id: 'acc-002',
    clientId: 'client-002',
    clientName: 'Fashion Hub',
    platform: 'facebook',
    accountName: 'Fashion Hub',
    accountHandle: 'FashionHubOfficial',
    followers: 89000,
    isConnected: true,
    lastSync: '2024-01-09 10:30'
  },
  {
    id: 'acc-003',
    clientId: 'client-001',
    clientName: 'TechCorp Inc.',
    platform: 'linkedin',
    accountName: 'TechCorp Inc.',
    accountHandle: 'techcorp-inc',
    followers: 45000,
    isConnected: true,
    lastSync: '2024-01-09 09:15'
  },
  {
    id: 'acc-004',
    clientId: 'client-001',
    clientName: 'TechCorp Inc.',
    platform: 'twitter',
    accountName: 'TechCorp',
    accountHandle: '@TechCorp',
    followers: 32000,
    isConnected: true,
    lastSync: '2024-01-09 09:15'
  },
  {
    id: 'acc-005',
    clientId: 'client-003',
    clientName: 'Green Earth',
    platform: 'instagram',
    accountName: 'Green Earth Org',
    accountHandle: '@greenearth_org',
    followers: 67000,
    isConnected: true,
    lastSync: '2024-01-09 08:45'
  },
  {
    id: 'acc-006',
    clientId: 'client-004',
    clientName: 'FinanceFirst',
    platform: 'linkedin',
    accountName: 'FinanceFirst',
    accountHandle: 'financefirst',
    followers: 28000,
    isConnected: true,
    lastSync: '2024-01-09 11:00'
  }
];

export const mockSocialPosts: SocialPost[] = [
  {
    id: 'post-001',
    accountId: 'acc-001',
    platform: 'instagram',
    clientName: 'Fashion Hub',
    content: '✨ New Spring Collection Alert! Discover our latest sustainable fashion pieces that blend style with environmental consciousness. Shop now! 🌿 #SustainableFashion #SpringCollection',
    media: ['/images/spring-collection-1.jpg'],
    scheduledDate: '2024-01-12 14:00',
    status: 'scheduled',
    campaignId: 'camp-001',
    createdBy: 'digital-2'
  },
  {
    id: 'post-002',
    accountId: 'acc-001',
    platform: 'instagram',
    clientName: 'Fashion Hub',
    content: '💫 Behind the scenes of our latest photoshoot! Meet the talented team bringing our vision to life. #BTS #FashionPhotography',
    media: ['/images/bts-1.jpg', '/images/bts-2.jpg'],
    scheduledDate: '2024-01-10 18:00',
    publishedDate: '2024-01-10 18:00',
    status: 'published',
    metrics: {
      impressions: 45000,
      reach: 38000,
      engagement: 4200,
      likes: 3800,
      comments: 320,
      shares: 80,
      clicks: 1200,
      ctr: 2.67
    },
    createdBy: 'digital-2'
  },
  {
    id: 'post-003',
    accountId: 'acc-003',
    platform: 'linkedin',
    clientName: 'TechCorp Inc.',
    content: 'Excited to announce our Q1 product roadmap! We\'re introducing AI-powered features that will revolutionize how you work. Read our full announcement: [link] #Innovation #AI #ProductUpdate',
    scheduledDate: '2024-01-11 09:00',
    publishedDate: '2024-01-11 09:00',
    status: 'published',
    metrics: {
      impressions: 12000,
      reach: 9800,
      engagement: 890,
      likes: 720,
      comments: 145,
      shares: 25,
      clicks: 450,
      ctr: 3.75
    },
    createdBy: 'digital-1'
  },
  {
    id: 'post-004',
    accountId: 'acc-005',
    platform: 'instagram',
    clientName: 'Green Earth',
    content: '🌍 This week we planted 5,000 trees! Together with our community, we\'re making a real impact. Every action counts. #Sustainability #ClimateAction #TreePlanting',
    media: ['/images/tree-planting.jpg'],
    scheduledDate: '2024-01-08 16:00',
    publishedDate: '2024-01-08 16:00',
    status: 'published',
    metrics: {
      impressions: 28000,
      reach: 23000,
      engagement: 3100,
      likes: 2800,
      comments: 210,
      shares: 90,
      clicks: 750,
      ctr: 2.68
    },
    createdBy: 'digital-1'
  },
  {
    id: 'post-005',
    accountId: 'acc-004',
    platform: 'twitter',
    clientName: 'TechCorp Inc.',
    content: 'Just shipped a major update! 🚀 New dashboard analytics, improved performance, and better mobile experience. Update now and let us know what you think! #ProductUpdate',
    scheduledDate: '2024-01-13 11:00',
    status: 'scheduled',
    createdBy: 'digital-1'
  },
  {
    id: 'post-006',
    accountId: 'acc-006',
    platform: 'linkedin',
    clientName: 'FinanceFirst',
    content: 'Market insights for Q1 2024: Our experts analyze the trends shaping the financial landscape. Download our comprehensive report. #Finance #MarketAnalysis #Investment',
    scheduledDate: '2024-01-14 10:00',
    status: 'scheduled',
    createdBy: 'digital-1'
  }
];

export const mockCampaignInsights: CampaignInsight[] = [
  {
    id: 'insight-001',
    clientId: 'client-002',
    clientName: 'Fashion Hub',
    period: 'Last 7 days',
    platform: 'instagram',
    insight: 'Instagram Reels are outperforming static posts by 145%. Consider increasing Reels production for better engagement.',
    type: 'success',
    generatedDate: '2024-01-09'
  },
  {
    id: 'insight-002',
    clientId: 'client-002',
    clientName: 'Fashion Hub',
    period: 'Last 30 days',
    platform: 'instagram',
    insight: 'Best posting time identified: Tuesday and Thursday between 6-8 PM achieve 40% higher engagement.',
    type: 'opportunity',
    generatedDate: '2024-01-09'
  },
  {
    id: 'insight-003',
    clientId: 'client-001',
    clientName: 'TechCorp Inc.',
    period: 'Last 14 days',
    platform: 'linkedin',
    insight: 'LinkedIn engagement has increased 28% this month. Product update posts drive the most clicks (avg. 3.8% CTR).',
    type: 'success',
    generatedDate: '2024-01-09'
  },
  {
    id: 'insight-004',
    clientId: 'client-003',
    clientName: 'Green Earth',
    period: 'Last 7 days',
    platform: 'instagram',
    insight: 'Story completion rate dropped to 45%. Consider shorter, more engaging story content.',
    type: 'warning',
    generatedDate: '2024-01-09'
  },
  {
    id: 'insight-005',
    clientId: 'client-004',
    clientName: 'FinanceFirst',
    period: 'Last 30 days',
    platform: 'linkedin',
    insight: 'Educational content generates 3x more shares than promotional posts. Opportunity to expand thought leadership.',
    type: 'opportunity',
    generatedDate: '2024-01-09'
  }
];
