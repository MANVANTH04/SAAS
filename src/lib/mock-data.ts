// ============================================
// COMPLETE MOCK DATA STRUCTURE
// ============================================

export const MOCK_DATA = {
  // ==========================================
  // USER DATA
  // ==========================================
  users: [
    {
      id: 1,
      email: 'demo@example.com',
      password: 'demo123',
      name: 'John Doe',
      company: 'Acme Corporation',
      companySize: '11-50',
      industry: 'Technology / SaaS',
      role: 'Product Manager',
      plan: 'pro',
      planPrice: 29,
      billingCycle: 'monthly',
      nextBillingDate: '2025-11-15',
      avatar: 'JD',
      avatarColor: 'bg-blue-500',
      joinedDate: '2025-09-15',
      brandVoice: 'Professional yet approachable, tech-focused',
      bio: 'Product manager passionate about AI and productivity. Building tools for creators.',
      phone: '+1 (555) 123-4567',
      timezone: 'America/Los_Angeles',
      language: 'en-US',
      twoFactorEnabled: true,
      emailVerified: true
    }
  ],

  // ==========================================
  // CONNECTED SOCIAL ACCOUNTS
  // ==========================================
  connectedAccounts: [
    {
      id: 1,
      platform: 'twitter',
      username: '@johndoe',
      displayName: 'John Doe',
      followers: 12547,
      following: 487,
      profileUrl: 'https://twitter.com/johndoe',
      connected: true,
      connectedDate: '2025-10-01',
      lastSync: '2 hours ago',
      lastPost: '2 hours ago',
      tokenExpiry: null,
      permissions: ['read', 'write', 'analytics'],
      status: 'active'
    },
    {
      id: 2,
      platform: 'linkedin',
      username: 'john-doe',
      displayName: 'John Doe',
      connections: 3241,
      profileUrl: 'https://linkedin.com/in/john-doe',
      connected: true,
      connectedDate: '2025-09-15',
      lastSync: '5 hours ago',
      lastPost: '1 day ago',
      tokenExpiry: '2025-12-05',
      permissions: ['read', 'write', 'analytics'],
      status: 'active',
      warning: 'Token expires in 45 days'
    },
    {
      id: 3,
      platform: 'facebook',
      username: 'Acme Corp Official',
      displayName: 'Acme Corporation',
      followers: 8923,
      profileUrl: 'https://facebook.com/acmecorp',
      connected: true,
      connectedDate: '2025-08-20',
      lastSync: '1 day ago',
      lastPost: '3 days ago',
      tokenExpiry: null,
      permissions: ['read', 'write', 'analytics'],
      status: 'active'
    }
  ],

  // ==========================================
  // PROJECTS/POSTS DATA
  // ==========================================
  posts: [
    {
      id: 1,
      content: '🚀 5 Productivity Hacks Every Developer Should Know in 2025\n\nAfter 10 years of coding, these are the habits that actually moved the needle:\n\n1️⃣ Time-block your calendar - No "quick chats" during deep work hours\n\n2️⃣ Start with the hardest task - Your brain is sharpest in the morning\n\n3️⃣ Single-task only - Multitasking is a myth\n\n4️⃣ Take real breaks - 5min walk > scrolling\n\n5️⃣ Batch similar tasks - Context switching kills productivity\n\nWhat\'s your #1 productivity hack? Drop it below! 👇\n\n#ProductivityTips #DevLife #Coding #TimeManagement #WorkSmart',
      platform: 'twitter',
      type: 'single',
      status: 'published',
      scheduledFor: '2025-10-20T10:00:00Z',
      publishedAt: '2025-10-20T10:00:00Z',
      createdAt: '2025-10-19T15:30:00Z',
      author: 'John Doe',
      authorId: 1,
      likes: 847,
      comments: 89,
      shares: 124,
      reach: 12450,
      engagementRate: 8.5,
      hashtags: ['#ProductivityTips', '#DevLife', '#Coding', '#TimeManagement', '#WorkSmart'],
      imageUrl: null,
      threadCount: 1,
      isViral: false
    },
    {
      id: 2,
      content: 'How we 10x\'d our growth in 90 days 📈\n\nSharing the exact playbook that took us from 1K to 10K users.\n\n[Full LinkedIn post content...]',
      platform: 'linkedin',
      type: 'single',
      status: 'published',
      scheduledFor: '2025-10-17T14:00:00Z',
      publishedAt: '2025-10-17T14:00:00Z',
      likes: 623,
      comments: 45,
      shares: 78,
      reach: 8230,
      engagementRate: 9.1,
      hashtags: ['#Growth', '#Startup', '#SaaS'],
      imageUrl: '/images/growth-chart.png'
    },
    {
      id: 3,
      content: 'Behind the scenes: Our product development journey\n\nFrom idea to launch in 6 months...',
      platform: 'facebook',
      type: 'single',
      status: 'published',
      scheduledFor: '2025-10-16T18:00:00Z',
      publishedAt: '2025-10-16T18:00:00Z',
      likes: 412,
      comments: 67,
      shares: 34,
      reach: 6890,
      engagementRate: 7.4,
      hashtags: ['#BehindTheScenes', '#ProductDevelopment'],
      imageUrl: '/images/team-photo.png'
    },
    // Scheduled posts
    {
      id: 4,
      content: '🧵 Thread: 5 productivity hacks every developer should know...\n\n1/6',
      platform: 'twitter',
      type: 'thread',
      status: 'scheduled',
      scheduledFor: '2025-10-20T14:00:00Z',
      publishedAt: null,
      createdAt: '2025-10-19T16:00:00Z',
      author: 'John Doe',
      threadCount: 6,
      estimatedReach: 8500,
      hashtags: ['#ProductivityTips', '#DevLife']
    },
    {
      id: 5,
      content: 'New blog post: How we achieved 99.9% uptime\n\nRead more: [link]',
      platform: 'linkedin',
      type: 'single',
      status: 'scheduled',
      scheduledFor: '2025-10-20T17:30:00Z',
      publishedAt: null,
      estimatedReach: 3200,
      imageUrl: '/images/blog-thumbnail.png'
    },
    // Draft posts
    {
      id: 6,
      content: 'Working on a new feature announcement...',
      platform: 'twitter',
      type: 'single',
      status: 'draft',
      createdAt: '2025-10-20T09:00:00Z',
      author: 'Sarah Smith'
    }
  ],

  // ==========================================
  // ANALYTICS DATA
  // ==========================================
  analytics: {
    overview: {
      totalPosts: 127,
      totalEngagement: 2847,
      totalReach: 45230,
      followerGrowth: 12.5,
      engagementRate: 5.8,
      avgEngagementPerPost: 22.4,
      bestPostingTime: '10:00 AM EST'
    },
    
    engagementOverTime: [
      { date: 'Oct 1', likes: 120, comments: 34, shares: 23, total: 177 },
      { date: 'Oct 2', likes: 145, comments: 41, shares: 28, total: 214 },
      { date: 'Oct 3', likes: 110, comments: 38, shares: 19, total: 167 },
      { date: 'Oct 4', likes: 178, comments: 52, shares: 34, total: 264 },
      { date: 'Oct 5', likes: 156, comments: 47, shares: 31, total: 234 },
      { date: 'Oct 6', likes: 189, comments: 58, shares: 41, total: 288 },
      { date: 'Oct 7', likes: 201, comments: 64, shares: 47, total: 312 },
      { date: 'Oct 8', likes: 167, comments: 49, shares: 35, total: 251 },
      { date: 'Oct 9', likes: 143, comments: 42, shares: 29, total: 214 },
      { date: 'Oct 10', likes: 198, comments: 61, shares: 44, total: 303 },
      { date: 'Oct 11', likes: 212, comments: 68, shares: 51, total: 331 },
      { date: 'Oct 12', likes: 187, comments: 55, shares: 39, total: 281 },
      { date: 'Oct 13', likes: 156, comments: 46, shares: 32, total: 234 },
      { date: 'Oct 14', likes: 234, comments: 72, shares: 56, total: 362 },
      { date: 'Oct 15', likes: 847, comments: 89, shares: 124, total: 1060 }, // Viral post
      { date: 'Oct 16', likes: 189, comments: 58, shares: 42, total: 289 },
      { date: 'Oct 17', likes: 623, comments: 45, shares: 78, total: 746 },
      { date: 'Oct 18', likes: 167, comments: 51, shares: 36, total: 254 },
      { date: 'Oct 19', likes: 203, comments: 62, shares: 47, total: 312 },
      { date: 'Oct 20', likes: 156, comments: 48, shares: 34, total: 238 }
    ],

    trafficSources: [
      { name: 'Direct', value: 35, color: '#3B82F6', users: 15830 },
      { name: 'Organic', value: 28, color: '#8B5CF6', users: 12648 },
      { name: 'Social', value: 20, color: '#EC4899', users: 9040 },
      { name: 'Referral', value: 12, color: '#10B981', users: 5420 },
      { name: 'Email', value: 5, color: '#F59E0B', users: 2260 }
    ],

    topPages: [
      { page: '/dashboard', views: 3247 },
      { page: '/projects', views: 2891 },
      { page: '/analytics', views: 1654 },
      { page: '/settings', views: 1203 },
      { page: '/billing', views: 892 }
    ],

    platformBreakdown: [
      {
        platform: 'twitter',
        posts: 45,
        engagement: 1847,
        reach: 23450,
        engagementRate: 7.9,
        growth: 1.2,
        topPost: { id: 1, engagement: 847 }
      },
      {
        platform: 'linkedin',
        posts: 23,
        engagement: 743,
        reach: 15280,
        engagementRate: 4.9,
        growth: 0.8,
        topPost: { id: 2, engagement: 623 }
      },
      {
        platform: 'facebook',
        posts: 18,
        engagement: 257,
        reach: 6500,
        engagementRate: 3.9,
        growth: 0.3,
        topPost: { id: 3, engagement: 412 }
      }
    ],

    contentPerformance: [
      { type: 'Threads', avgEngagement: 8.5, count: 12 },
      { type: 'Videos', avgEngagement: 7.2, count: 8 },
      { type: 'Images', avgEngagement: 5.8, count: 45 },
      { type: 'Text Only', avgEngagement: 3.4, count: 52 },
      { type: 'Polls', avgEngagement: 2.9, count: 10 }
    ],

    demographics: {
      ageGroups: [
        { range: '18-24', percentage: 15 },
        { range: '25-34', percentage: 42 },
        { range: '35-44', percentage: 28 },
        { range: '45-54', percentage: 12 },
        { range: '55+', percentage: 3 }
      ],
      gender: {
        male: 58,
        female: 39,
        other: 3
      },
      topLocations: [
        { country: 'United States', percentage: 45 },
        { country: 'United Kingdom', percentage: 18 },
        { country: 'Canada', percentage: 12 },
        { country: 'India', percentage: 8 },
        { country: 'Australia', percentage: 5 },
        { country: 'Other', percentage: 12 }
      ]
    },

    bestTimes: {
      heatmap: [
        // Hour, Day of week, engagement score (0-100)
        { hour: 6, day: 'Mon', score: 15 },
        { hour: 9, day: 'Mon', score: 65 },
        { hour: 12, day: 'Mon', score: 82 },
        { hour: 15, day: 'Mon', score: 95 },
        { hour: 18, day: 'Mon', score: 78 },
        { hour: 21, day: 'Mon', score: 45 },
        // ... more data points for each day/hour
      ],
      recommendations: [
        'Monday-Friday 3-6 PM',
        'Wednesday 12-6 PM',
        'Avoid: Weekends before 12 PM'
      ]
    }
  },

  // ==========================================
  // TEAM MEMBERS
  // ==========================================
  teamMembers: [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@acme.com',
      role: 'admin',
      status: 'active',
      avatar: 'JD',
      avatarColor: 'bg-blue-500',
      lastActive: '2 hours ago',
      joinedDate: '2025-09-15',
      postsCreated: 127,
      edits: 45
    },
    {
      id: 2,
      name: 'Sarah Smith',
      email: 'sarah@acme.com',
      role: 'editor',
      status: 'active',
      avatar: 'SS',
      avatarColor: 'bg-purple-500',
      lastActive: '2 hours ago',
      joinedDate: '2025-09-20',
      postsCreated: 34,
      edits: 12
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@acme.com',
      role: 'editor',
      status: 'active',
      avatar: 'MJ',
      avatarColor: 'bg-green-500',
      lastActive: '1 day ago',
      joinedDate: '2025-09-22',
      postsCreated: 23,
      edits: 8
    },
    {
      id: 4,
      name: 'Anna Kim',
      email: 'anna@acme.com',
      role: 'viewer',
      status: 'active',
      avatar: 'AK',
      avatarColor: 'bg-orange-500',
      lastActive: '3 days ago',
      joinedDate: '2025-10-01',
      postsCreated: 0,
      edits: 0
    },
    {
      id: 5,
      name: 'Lisa Brown',
      email: 'lisa@acme.com',
      role: 'editor',
      status: 'invited',
      avatar: 'LB',
      avatarColor: 'bg-pink-500',
      lastActive: 'Never',
      joinedDate: null,
      postsCreated: 0,
      edits: 0
    }
  ],

  // ==========================================
  // TEMPLATES
  // ==========================================
  templates: [
    {
      id: 1,
      name: 'Product Launch Announcement',
      category: 'promotional',
      platform: 'twitter',
      content: '🎉 Excited to announce {product_name}!\n\n{brief_description}\n\nKey features:\n• {feature_1}\n• {feature_2}\n• {feature_3}\n\nTry it now: {link}\n\n{hashtags}',
      uses: 23,
      isPublic: true,
      createdBy: 'John Doe',
      createdAt: '2025-09-20'
    },
    {
      id: 2,
      name: 'Monday Motivation',
      category: 'engagement',
      platform: 'all',
      content: 'Happy Monday! 💪\n\nThis week\'s focus: {weekly_theme}\n\n{motivational_quote}\n\nWhat are you working on this week? 👇\n\n#MondayMotivation #ProductivityTips',
      uses: 47,
      isPublic: true,
      createdBy: 'Sarah Smith',
      createdAt: '2025-09-25'
    }
    // ... more templates
  ],

  // ==========================================
  // BLOG POSTS
  // ==========================================
  blogPosts: [
    {
      id: 1,
      title: '10 Ways AI is Transforming Business in 2025',
      excerpt: 'Discover how artificial intelligence is revolutionizing the way companies operate and compete in the modern marketplace.',
      category: 'Industry Insights',
      author: 'Sarah Johnson',
      date: '2025-10-18',
      readTime: '8 min read',
      featured: true,
      imageUrl: '/images/blog/ai-business.jpg',
      slug: 'ai-transforming-business-2025'
    },
    {
      id: 2,
      title: 'How We Achieved 99.9% Uptime: A Technical Deep Dive',
      excerpt: 'Behind the scenes look at our infrastructure, monitoring, and disaster recovery processes.',
      category: 'Product Updates',
      author: 'Mike Chen',
      date: '2025-10-15',
      readTime: '12 min read',
      featured: false,
      imageUrl: '/images/blog/uptime.jpg',
      slug: 'achieving-99-uptime'
    }
    // ... more blog posts (15 total)
  ],

  // ==========================================
  // TESTIMONIALS
  // ==========================================
  testimonials: [
    {
      id: 1,
      quote: 'SocialGenius transformed how our team collaborates. We\'ve seen a 300% increase in productivity since switching.',
      author: 'David Chen',
      title: 'CTO',
      company: 'TechCorp',
      avatar: 'DC',
      rating: 5
    },
    {
      id: 2,
      quote: 'The best investment we made this year. The ROI was immediate and our team loves using it daily.',
      author: 'Jennifer Lee',
      title: 'VP of Operations',
      company: 'GlobalStart',
      avatar: 'JL',
      rating: 5
    },
    {
      id: 3,
      quote: 'Incredible platform with world-class support. They helped us migrate our entire infrastructure seamlessly.',
      author: 'Robert Taylor',
      title: 'Engineering Manager',
      company: 'InnovateLabs',
      avatar: 'RT',
      rating: 5
    }
  ],

  // ==========================================
  // NOTIFICATIONS
  // ==========================================
  notifications: [
    {
      id: 1,
      title: '@sarahchen mentioned you',
      message: '"This is gold! 🔥 Especially tip #3..."',
      type: 'mention',
      platform: 'twitter',
      read: false,
      time: '5 min ago',
      link: '/dashboard/engagement',
      sentiment: 'positive'
    },
    {
      id: 2,
      title: 'Post "5 productivity hacks..." went viral!',
      message: '847 engagements and counting',
      type: 'viral',
      platform: 'twitter',
      read: false,
      time: '2 hours ago',
      link: '/dashboard/analytics'
    },
    {
      id: 3,
      title: 'New comment on your post',
      message: 'Mike Rodriguez: "Curious about tip #4..."',
      type: 'comment',
      platform: 'linkedin',
      read: true,
      time: '5 hours ago',
      link: '/dashboard/engagement'
    }
  ],

  // ==========================================
  // HASHTAGS
  // ==========================================
  trendingHashtags: [
    {
      tag: '#AI',
      volume: 47200,
      trend: 125, // +125%
      engagement: 8.2,
      competition: 'high',
      relevance: 5,
      related: ['#ArtificialIntelligence', '#MachineLearning', '#AITools', '#FutureOfAI']
    },
    {
      tag: '#ProductivityTips',
      volume: 12800,
      trend: 45,
      engagement: 6.9,
      competition: 'medium',
      relevance: 5,
      related: ['#Productivity', '#TimeManagement', '#WorkSmart']
    }
    // ... more hashtags
  ],

  // ==========================================
  // COMPETITORS
  // ==========================================
  competitors: [
    {
      id: 1,
      platform: 'twitter',
      username: '@competitorA',
      displayName: 'TechStartup Inc',
      followers: 45230,
      growth: 2.3,
      avgEngagement: 387,
      engagementGrowth: 15,
      postFrequency: 4.2,
      topContentType: 'threads',
      topContentEngagement: 8.5,
      bestPostingTime: '10:00 AM EST',
      topHashtag: '#TechTips',
      trackedSince: '2025-10-01',
      recentPosts: [
        {
        id: 1,
        content: '10 AI tools that will replace your job (unless you use them first)...',
        engagement: 2400,
        engagementRate: 8.9,
        type: 'thread',
        tweetCount: 12,
        postedAt: '2 days ago',
        hashtags: ['#AI', '#FutureOfWork', '#TechTools']
        }
      ]
    },
    {
      id: 2,
      platform: 'linkedin',
      username: 'CompetitorB',
      displayName: 'MarketingPro Agency',
      connections: 28450,
      growth: 1.8,
      avgEngagement: 234,
      engagementGrowth: 8,
      postFrequency: 2.1,
      topContentType: 'how-to',
      trackedSince: '2025-10-01'
    }
  ],
  // ==========================================
  // ACTIVITY LOG
  // ==========================================
  activityLog: [
    {
      id: 1,
      action: 'Posted to Twitter',
      details: '"5 productivity hacks every developer..."',
      user: 'John Doe',
      time: '2 hours ago',
      status: 'success',
      icon: '🐦'
    },
    {
      id: 2,
      action: 'Generated 5 posts',
      details: 'For Twitter, LinkedIn, Facebook',
      user: 'Sarah Smith',
      time: '5 hours ago',
      status: 'success',
      icon: '✨'
    },
    {
      id: 3,
      action: 'Replied to comment',
      details: 'On: "10 productivity tips..."',
      user: 'Sarah Smith',
      time: '1 day ago',
      status: 'success',
      icon: '💬'
    },
    {
      id: 4,
      action: 'Weekly report generated',
      details: 'Engagement up 23% from last week',
      user: 'System',
      time: '2 days ago',
      status: 'success',
      icon: '📊'
    }
  ],
  // ==========================================
  // USAGE STATS
  // ==========================================
  usage: {
    currentPeriod: {
      start: '2025-10-15',
      end: '2025-11-15',
      daysRemaining: 25
    },
    limits: {
      aiPosts: { used: 247, limit: 500, percentage: 49 },
      connectedAccounts: { used: 3, limit: 5, percentage: 60 },
      teamMembers: { used: 5, limit: 5, percentage: 100 },
      storage: { used: 2.3, limit: 100, unit: 'GB', percentage: 2 },
      scheduledPosts: { used: 18, limit: null, percentage: 0 }
    }
  },
  // ==========================================
  // INTEGRATIONS
  // ==========================================
  integrations: [
    {
      id: 1,
      name: 'Slack',
      category: 'communication',
      description: 'Receive notifications in #social-media channel',
      logo: '/images/integrations/slack.svg',
      connected: true,
      connectedDate: '2025-10-01',
      settings: {
        channel: '#social-media',
        notifications: ['post.published', 'post.viral', 'mention.received']
      }
    },
    {
      id: 2,
      name: 'Google Analytics',
      category: 'analytics',
      description: 'Track social traffic to your website',
      logo: '/images/integrations/google-analytics.svg',
      connected: true,
      connectedDate: '2025-10-05',
      settings: {
        propertyId: 'UA-123456789-1'
      }
    },
    {
      id: 3,
      name: 'Notion',
      category: 'productivity',
      description: 'Sync content calendar to Notion database',
      logo: '/images/integrations/notion.svg',
      connected: false
    }
    // ... 60+ more integrations
  ]
};

// ==========================================
// AUTHENTICATION HELPERS
// ==========================================
export const authenticateUser = (email, password) => {
  const user = MOCK_DATA.users.find(
    u => u.email === email && u.password === password
  );
  return user || null;
};

export const getUserById = (id) => {
  return MOCK_DATA.users.find(u => u.id === id);
};

// ==========================================
// POST HELPERS
// ==========================================
export const getPostsByStatus = (status) => {
  return MOCK_DATA.posts.filter(p => p.status === status);
};

export const getPostsByPlatform = (platform) => {
  return MOCK_DATA.posts.filter(p => p.platform === platform);
};

export const getTopPosts = (limit = 5) => {
  return [...MOCK_DATA.posts]
    .filter(p => p.status === 'published')
    .sort((a, b) => (b.likes + b.comments + b.shares) - (a.likes + a.comments + a.shares))
    .slice(0, limit);
};
