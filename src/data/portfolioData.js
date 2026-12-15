export const PROFILE = {
  name: 'Sahil Sarjerao Khot',
  shortName: 'Sahil Khot',
  role: 'Data Analyst',
  typingRoles: [
    'Data Analyst',
    'SQL & Python Developer',
    'Power BI Specialist',
    'Business Intelligence Analyst',
  ],
  headline:
    'Transforming raw, complex datasets into clear visual stories, automated workflows, and actionable business insights.',
  email: 'khot8001@gmail.com',
  phone: '+91 8149142992',
  location: 'Maharashtra, India',
  github: 'https://github.com/sahil9118',
  linkedin: 'https://www.linkedin.com/in/sahil-khot-2458b72ba',
};

export const SKILLS = [
  { name: 'Python', level: 90, category: 'Programming' },
  { name: 'SQL', level: 92, category: 'Database' },
  { name: 'Power BI', level: 88, category: 'BI & Dashboards' },
  { name: 'Excel', level: 88, category: 'Spreadsheets' },
  { name: 'Pandas', level: 89, category: 'Data Processing' },
  { name: 'NumPy', level: 85, category: 'Numerical Computing' },
  { name: 'Matplotlib', level: 84, category: 'Visualization' },
  { name: 'Seaborn', level: 84, category: 'Visualization' },
  { name: 'MySQL', level: 87, category: 'Database' },
  { name: 'Data Visualization', level: 90, category: 'Analytics' },
  { name: 'Data Cleaning', level: 92, category: 'Analytics' },
  { name: 'Exploratory Data Analysis', level: 90, category: 'Analytics' },
];

export const PROJECTS = [
  {
    id: 'supply-chain',
    title: 'Supply Chain & Logistics Analytics',
    category: 'Operations & BI',
    problem:
      'High delivery delays and uneven inventory levels across regional warehouses reduced fulfillment efficiency.',
    description:
      'End-to-end supply chain analytics tracking shipment lead times, carrier performance, and warehouse stockouts.',
    features: [
      'On-time delivery & SLA tracking',
      'Warehouse inventory turnover KPIs',
      'Bottleneck & route delay breakdown',
    ],
    tech: ['Python', 'SQL', 'Power BI', 'Pandas'],
    github: 'https://github.com/sahil9118',
    demo: '#dashboard',
    gradient: 'from-blue-600/30 via-cyan-500/20 to-indigo-900/40',
  },
  {
    id: 'customer-churn',
    title: 'Customer Churn Prediction',
    category: 'Predictive Analytics',
    problem:
      'Subscription businesses lose recurring revenue when at-risk customers are identified too late.',
    description:
      'Exploratory analysis and predictive modeling to identify key churn drivers and segment high-risk customers.',
    features: [
      'Cohort & tenure retention analysis',
      'Feature importance for churn drivers',
      'Actionable customer risk segments',
    ],
    tech: ['Python', 'Pandas', 'NumPy', 'Seaborn'],
    github: 'https://github.com/sahil9118',
    demo: '#dashboard',
    gradient: 'from-purple-600/30 via-fuchsia-500/20 to-slate-900/40',
  },
  {
    id: 'fraud-detection',
    title: 'Fraud Detection System',
    category: 'Risk & Anomaly Analytics',
    problem:
      'Suspicious financial transactions often blend into high-volume normal activity, making manual review slow.',
    description:
      'Data-driven anomaly detection workflow flagging unusual transaction amounts, frequencies, and patterns.',
    features: [
      'Outlier & velocity pattern detection',
      'Imbalanced dataset preprocessing',
      'Precision-focused alert summaries',
    ],
    tech: ['Python', 'SQL', 'Pandas', 'Matplotlib'],
    github: 'https://github.com/sahil9118',
    demo: '#dashboard',
    gradient: 'from-cyan-600/30 via-blue-500/20 to-slate-900/40',
  },
  {
    id: 'live-stock',
    title: 'Live Stock Trading Dashboard',
    category: 'Financial Analytics',
    problem:
      'Traders and analysts need consolidated views of price trends, volume spikes, and moving averages.',
    description:
      'Interactive market analytics dashboard visualizing historical price action, volume, and technical indicators.',
    features: [
      'Moving average & trend overlays',
      'Volume & volatility comparison',
      'Multi-ticker performance tracking',
    ],
    tech: ['Python', 'Pandas', 'Power BI', 'SQL'],
    github: 'https://github.com/sahil9118',
    demo: '#dashboard',
    gradient: 'from-emerald-600/30 via-cyan-500/20 to-slate-900/40',
  },
  {
    id: 'walmart-sales',
    title: 'Walmart Sales Dashboard',
    category: 'Power BI',
    problem:
      'Regional managers lacked a unified view of branch revenue, product line performance, and seasonal peaks.',
    description:
      'Interactive Power BI dashboard tracking branch revenue trends, product categories, and key sales KPIs.',
    features: [
      'Branch & city revenue comparison',
      'Product category margin & volume',
      'Monthly & seasonal trend slicers',
    ],
    tech: ['Power BI', 'SQL', 'Excel', 'DAX'],
    github: 'https://github.com/sahil9118',
    demo: '#dashboard',
    gradient: 'from-blue-600/30 via-indigo-500/20 to-purple-900/40',
  },
  {
    id: 'uber-analytics',
    title: 'Uber Data Analytics',
    category: 'Mobility & Geospatial',
    problem:
      'Understanding peak ride demand hours, pickup hotspots, and fare patterns across large trip logs.',
    description:
      'Comprehensive trip data analysis uncovering peak demand windows, route patterns, and driver utilization.',
    features: [
      'Hourly & weekday demand heatmaps',
      'Trip distance vs. fare analysis',
      'Pickup & drop-off zone insights',
    ],
    tech: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    github: 'https://github.com/sahil9118',
    demo: '#dashboard',
    gradient: 'from-violet-600/30 via-purple-500/20 to-slate-900/40',
  },
  {
    id: 'blinkit-sales',
    title: 'Blinkit Sales Analysis',
    category: 'Power BI',
    problem:
      'Quick-commerce teams need visibility into outlet performance, item fat content/category mix, and ratings.',
    description:
      'Visual Power BI report analyzing outlet performance, item categories, and customer buying patterns.',
    features: [
      'Outlet tier & size revenue split',
      'Top-selling item category breakdown',
      'Customer rating & sales correlation',
    ],
    tech: ['Power BI', 'Excel', 'Data Cleaning'],
    github: 'https://github.com/sahil9118',
    demo: '#dashboard',
    gradient: 'from-amber-500/25 via-cyan-500/20 to-slate-900/40',
  },
  {
    id: 'sql-chatbot',
    title: 'SQL Chatbot Using Generative AI',
    category: 'AI + Data Engineering',
    problem:
      'Non-technical stakeholders struggle to write SQL queries to get quick answers from relational databases.',
    description:
      'Ask questions in plain English and get instant SQL queries and database answers using Python and Generative AI.',
    features: [
      'Natural language to SQL translation',
      'Automated query execution & formatting',
      'Schema-aware prompt engineering',
    ],
    tech: ['Python', 'SQL', 'MySQL', 'Generative AI'],
    github: 'https://github.com/sahil9118',
    demo: '#dashboard',
    gradient: 'from-cyan-500/30 via-purple-500/25 to-blue-900/40',
  },
];

export const TIMELINE = [
  {
    period: '2023 – 2027',
    title: 'B.E / B.Tech — D. Y. Patil Agriculture & Technical University',
    subtitle: 'GPA: 5.90',
    description:
      'Building a strong foundation in data structures, database management systems, Python programming, and applied analytics.',
    type: 'education',
  },
  {
    period: '2024 – Present',
    title: 'Data Analytics & BI Projects',
    subtitle: 'Python • SQL • Power BI • EDA',
    description:
      'Designed and built end-to-end analytics dashboards, automated SQL workflows, and exploratory data analysis notebooks.',
    type: 'experience',
  },
  {
    period: '2023',
    title: 'Higher Secondary (12th)',
    subtitle: '51%',
    description: 'Completed higher secondary education with focus on science and mathematics.',
    type: 'education',
  },
  {
    period: '2021',
    title: 'Secondary School (10th)',
    subtitle: '70.40%',
    description: 'Completed secondary school education with strong analytical fundamentals.',
    type: 'education',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Python for Data Science & Analytics',
    issuer: 'Data Analytics Track',
    skills: ['Python', 'Pandas', 'NumPy', 'EDA'],
  },
  {
    title: 'SQL & Relational Database Management',
    issuer: 'Database & Querying',
    skills: ['SQL', 'MySQL', 'Joins', 'Aggregations'],
  },
  {
    title: 'Power BI & Business Intelligence',
    issuer: 'BI & Visualization',
    skills: ['Power BI', 'DAX', 'KPI Dashboards'],
  },
  {
    title: 'Excel & Data Cleaning Foundations',
    issuer: 'Spreadsheet Analytics',
    skills: ['Excel', 'Pivot Tables', 'Data Cleaning'],
  },
];

export const DASHBOARD_TABS = [
  {
    id: 'revenue',
    label: 'Revenue Charts',
    kpis: [
      { label: 'Total Revenue', value: '$1.42M', delta: '+14.2%' },
      { label: 'Avg Order Value', value: '$86.40', delta: '+4.8%' },
      { label: 'Gross Margin', value: '34.6%', delta: '+2.1%' },
    ],
    bars: [
      { name: 'Jan', value: 58 },
      { name: 'Feb', value: 64 },
      { name: 'Mar', value: 72 },
      { name: 'Apr', value: 69 },
      { name: 'May', value: 85 },
      { name: 'Jun', value: 94 },
    ],
  },
  {
    id: 'sales',
    label: 'Sales Analytics',
    kpis: [
      { label: 'Total Orders', value: '16,420', delta: '+11.5%' },
      { label: 'Conversion Rate', value: '3.84%', delta: '+0.6%' },
      { label: 'Top Category', value: 'Electronics', delta: '38% share' },
    ],
    bars: [
      { name: 'Elec', value: 92 },
      { name: 'Home', value: 76 },
      { name: 'Fash', value: 68 },
      { name: 'Groc', value: 84 },
      { name: 'Beau', value: 54 },
      { name: 'Spor', value: 61 },
    ],
  },
  {
    id: 'customer',
    label: 'Customer Analytics',
    kpis: [
      { label: 'Active Customers', value: '9,840', delta: '+9.3%' },
      { label: 'Retention Rate', value: '78.5%', delta: '+3.2%' },
      { label: 'Churn Risk', value: '6.4%', delta: '-1.8%' },
    ],
    bars: [
      { name: 'New', value: 62 },
      { name: 'Repeat', value: 88 },
      { name: 'VIP', value: 74 },
      { name: 'At-Risk', value: 32 },
      { name: 'Loyal', value: 91 },
      { name: 'Dormant', value: 24 },
    ],
  },
  {
    id: 'delivery',
    label: 'Delivery Performance',
    kpis: [
      { label: 'On-Time Delivery', value: '94.2%', delta: '+2.7%' },
      { label: 'Avg Lead Time', value: '2.4 Days', delta: '-0.4d' },
      { label: 'SLA Compliance', value: '96.8%', delta: '+1.5%' },
    ],
    bars: [
      { name: 'North', value: 95 },
      { name: 'South', value: 92 },
      { name: 'East', value: 88 },
      { name: 'West', value: 96 },
      { name: 'Central', value: 90 },
      { name: 'Metro', value: 98 },
    ],
  },
  {
    id: 'inventory',
    label: 'Inventory Analysis',
    kpis: [
      { label: 'Stock Turnover', value: '6.8x', delta: '+0.9x' },
      { label: 'Stockout Rate', value: '1.9%', delta: '-0.7%' },
      { label: 'Holding Cost', value: '11.2%', delta: '-1.4%' },
    ],
    bars: [
      { name: 'WH-A', value: 82 },
      { name: 'WH-B', value: 74 },
      { name: 'WH-C', value: 91 },
      { name: 'WH-D', value: 67 },
      { name: 'WH-E', value: 86 },
      { name: 'WH-F', value: 79 },
    ],
  },
];
