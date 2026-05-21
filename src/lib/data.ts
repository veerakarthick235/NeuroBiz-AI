// ============================================
// NeuroBiz AI — Mock Data & Constants
// ============================================

export const FEATURES = [
  {
    id: "analytics",
    title: "AI Analytics",
    description: "Deep business intelligence powered by machine learning. Analyze revenue trends, customer behavior, and market patterns in real-time.",
    icon: "BarChart3",
    gradient: "from-indigo-500 to-cyan-500",
  },
  {
    id: "whatsapp",
    title: "WhatsApp Automation",
    description: "Automated follow-ups, lead nurturing, and customer engagement through intelligent WhatsApp message sequences.",
    icon: "MessageCircle",
    gradient: "from-emerald-500 to-cyan-500",
  },
  {
    id: "crm",
    title: "CRM Intelligence",
    description: "AI-powered customer relationship management that predicts conversion probability and suggests optimal actions.",
    icon: "Users",
    gradient: "from-purple-500 to-indigo-500",
  },
  {
    id: "chatbot",
    title: "AI Chatbot",
    description: "Context-aware chatbot that understands your business data and handles customer inquiries with human-like precision.",
    icon: "Bot",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    id: "website",
    title: "AI Website Builder",
    description: "Generate complete, responsive websites in seconds. Just describe your business and watch the magic happen.",
    icon: "Globe",
    gradient: "from-rose-500 to-purple-500",
  },
  {
    id: "recommendations",
    title: "Smart Recommendations",
    description: "AI-driven insights that suggest the best next actions, optimal pricing strategies, and growth opportunities.",
    icon: "Lightbulb",
    gradient: "from-amber-500 to-rose-500",
  },
  {
    id: "workflow",
    title: "Workflow Automation",
    description: "Build intelligent automation rules that trigger actions based on customer behavior and business events.",
    icon: "Workflow",
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    id: "leads",
    title: "Lead Prioritization",
    description: "ML-powered lead scoring that ranks prospects by conversion likelihood, ensuring you focus on high-value opportunities.",
    icon: "Target",
    gradient: "from-emerald-500 to-teal-500",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Chen",
    title: "CEO & Co-founder",
    company: "TechScale AI",
    avatar: "SC",
    rating: 5,
    quote: "NeuroBiz AI transformed how we manage our entire business. Our conversion rates jumped 47% in the first quarter. The AI insights are genuinely actionable — not just fancy charts.",
  },
  {
    id: 2,
    name: "Marcus Rivera",
    title: "Head of Growth",
    company: "FinFlow Labs",
    avatar: "MR",
    rating: 5,
    quote: "We replaced 6 different tools with NeuroBiz AI. The WhatsApp automation alone saves us 20 hours per week. It feels like having an extra team member who never sleeps.",
  },
  {
    id: 3,
    name: "Priya Sharma",
    title: "VP of Sales",
    company: "CloudNova",
    avatar: "PS",
    rating: 5,
    quote: "The lead prioritization is scary accurate. We closed $2.3M in deals last quarter by focusing on the leads NeuroBiz AI flagged as high-probability. Game changer.",
  },
  {
    id: 4,
    name: "James O'Brien",
    title: "Founder",
    company: "DataPulse",
    avatar: "JO",
    rating: 5,
    quote: "I built our entire company website using the AI builder in 10 minutes. The CRM integration is seamless. This is what business software should feel like in 2026.",
  },
  {
    id: 5,
    name: "Elena Volkov",
    title: "COO",
    company: "Nextera Solutions",
    avatar: "EV",
    rating: 5,
    quote: "Enterprise-grade features at a fraction of the cost. The AI chatbot handles 73% of our support tickets automatically. Our team can finally focus on strategic work.",
  },
  {
    id: 6,
    name: "David Park",
    title: "Director of Operations",
    company: "Quantum Retail",
    avatar: "DP",
    rating: 5,
    quote: "The analytics dashboard is beautiful and actually useful. Real-time insights that helped us identify a $500K revenue opportunity we would have completely missed.",
  },
];

export const PRICING_PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: 29,
    annualPrice: 24,
    description: "Perfect for solo entrepreneurs and small teams getting started with AI-powered business tools.",
    features: [
      "Up to 500 contacts",
      "AI Analytics Dashboard",
      "Basic CRM features",
      "5 AI chatbot conversations/day",
      "1 AI-generated website",
      "Email support",
      "Basic reporting",
      "WhatsApp integration (100 msgs/mo)",
    ],
    popular: false,
    cta: "Start Free Trial",
  },
  {
    id: "pro",
    name: "Pro",
    price: 99,
    annualPrice: 79,
    description: "For growing businesses that need full AI capabilities and advanced automation tools.",
    features: [
      "Up to 10,000 contacts",
      "Advanced AI Analytics",
      "Full CRM suite",
      "Unlimited AI chatbot",
      "10 AI-generated websites",
      "Priority support",
      "Custom reporting",
      "WhatsApp automation (unlimited)",
      "Workflow automation",
      "Lead scoring & prioritization",
      "AI business insights",
      "API access",
    ],
    popular: true,
    cta: "Start Free Trial",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: null,
    annualPrice: null,
    description: "Custom solutions for large organizations with dedicated support and SLA guarantees.",
    features: [
      "Unlimited contacts",
      "Enterprise AI Analytics",
      "Custom CRM workflows",
      "White-label AI chatbot",
      "Unlimited AI websites",
      "24/7 dedicated support",
      "Custom integrations",
      "Advanced security (SOC2)",
      "Dedicated account manager",
      "Custom AI model training",
      "On-premise deployment option",
      "SLA guarantee (99.9%)",
    ],
    popular: false,
    cta: "Contact Sales",
  },
];

export const FAQ_ITEMS = [
  {
    question: "How does NeuroBiz AI's artificial intelligence work?",
    answer: "NeuroBiz AI uses advanced large language models (GPT-4 and proprietary fine-tuned models) combined with your business data to generate actionable insights, automate tasks, and predict outcomes. Our AI analyzes patterns across CRM data, sales metrics, and customer interactions to provide context-aware recommendations.",
  },
  {
    question: "Can I integrate NeuroBiz AI with my existing tools?",
    answer: "Absolutely. NeuroBiz AI integrates with 200+ popular tools including Slack, HubSpot, Salesforce, Google Workspace, Zapier, and more. Our REST API also allows custom integrations with any platform.",
  },
  {
    question: "Is my data secure?",
    answer: "Security is our top priority. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We're SOC 2 Type II certified, GDPR compliant, and offer data residency options. Enterprise plans include additional security features like SSO, audit logs, and IP whitelisting.",
  },
  {
    question: "How long does setup take?",
    answer: "Most teams are up and running in under 15 minutes. Our guided onboarding wizard walks you through connecting your data sources, and our AI starts generating insights within hours of data ingestion.",
  },
  {
    question: "What's the difference between Pro and Enterprise?",
    answer: "Pro is designed for growing businesses with up to 10,000 contacts and includes all core AI features. Enterprise adds unlimited scale, custom AI model training, dedicated support, SLA guarantees, and advanced security features like SOC 2 compliance and SSO.",
  },
  {
    question: "Can I use the AI Website Builder for client projects?",
    answer: "Yes! Pro and Enterprise plans allow you to generate AI websites for clients. Enterprise plans include white-labeling options so you can offer website generation as your own service.",
  },
  {
    question: "Do you offer a free trial?",
    answer: "Yes, we offer a 14-day free trial on all plans with no credit card required. You'll get full access to all features in your selected tier so you can evaluate the platform thoroughly.",
  },
  {
    question: "What kind of support do you offer?",
    answer: "Starter plans include email support (24-hour response). Pro plans include priority email and chat support (4-hour response). Enterprise plans include 24/7 dedicated support with a named account manager and 1-hour response SLA.",
  },
  {
    question: "Can the AI chatbot be customized for my business?",
    answer: "Yes. The AI chatbot learns from your business data, FAQs, and customer interactions. You can customize its personality, response style, and escalation rules. Enterprise plans include custom AI model training for even more accurate responses.",
  },
  {
    question: "What happens to my data if I cancel?",
    answer: "You own your data. Upon cancellation, you can export all your data in standard formats (CSV, JSON). We retain your data for 30 days after cancellation for easy reactivation, after which it's permanently deleted.",
  },
];

export const DASHBOARD_METRICS = [
  {
    title: "Total Revenue",
    value: 284520,
    change: 12.5,
    format: "currency",
    icon: "DollarSign",
    color: "emerald",
  },
  {
    title: "Active Customers",
    value: 2847,
    change: 8.3,
    format: "number",
    icon: "Users",
    color: "cyan",
  },
  {
    title: "Conversion Rate",
    value: 24.8,
    change: 3.2,
    format: "percentage",
    icon: "TrendingUp",
    color: "indigo",
  },
  {
    title: "Growth Rate",
    value: 18.6,
    change: 5.1,
    format: "percentage",
    icon: "Zap",
    color: "purple",
  },
];

export const REVENUE_DATA = [
  { month: "Jan", revenue: 42000, leads: 320, conversions: 78 },
  { month: "Feb", revenue: 48000, leads: 380, conversions: 92 },
  { month: "Mar", revenue: 52000, leads: 420, conversions: 108 },
  { month: "Apr", revenue: 58000, leads: 460, conversions: 118 },
  { month: "May", revenue: 64000, leads: 510, conversions: 132 },
  { month: "Jun", revenue: 72000, leads: 580, conversions: 148 },
  { month: "Jul", revenue: 68000, leads: 540, conversions: 138 },
  { month: "Aug", revenue: 78000, leads: 620, conversions: 156 },
  { month: "Sep", revenue: 85000, leads: 680, conversions: 172 },
  { month: "Oct", revenue: 92000, leads: 740, conversions: 188 },
  { month: "Nov", revenue: 98000, leads: 790, conversions: 198 },
  { month: "Dec", revenue: 108000, leads: 860, conversions: 218 },
];

export const LEADS_DATA = [
  { id: 1, name: "Acme Corp", contact: "John Smith", email: "john@acme.com", score: 94, status: "Hot", value: "$45,000", source: "Website", lastActivity: "2 hours ago" },
  { id: 2, name: "TechVision Inc", contact: "Lisa Wang", email: "lisa@techvision.io", score: 87, status: "Warm", value: "$32,000", source: "Referral", lastActivity: "5 hours ago" },
  { id: 3, name: "Global Systems", contact: "Robert Chen", email: "r.chen@globalsys.com", score: 82, status: "Warm", value: "$68,000", source: "LinkedIn", lastActivity: "1 day ago" },
  { id: 4, name: "NextGen Solutions", contact: "Maria Garcia", email: "maria@nextgen.co", score: 76, status: "Warm", value: "$28,000", source: "Website", lastActivity: "1 day ago" },
  { id: 5, name: "DataStream AI", contact: "Alex Johnson", email: "alex@datastream.ai", score: 71, status: "Cold", value: "$55,000", source: "Event", lastActivity: "3 days ago" },
  { id: 6, name: "CloudPeak", contact: "Emma Wilson", email: "emma@cloudpeak.io", score: 68, status: "Cold", value: "$22,000", source: "Ads", lastActivity: "4 days ago" },
  { id: 7, name: "Quantum Labs", contact: "David Kim", email: "david@quantumlabs.tech", score: 92, status: "Hot", value: "$78,000", source: "Referral", lastActivity: "1 hour ago" },
  { id: 8, name: "SkyBridge Tech", contact: "Nina Patel", email: "nina@skybridge.com", score: 85, status: "Hot", value: "$41,000", source: "Website", lastActivity: "3 hours ago" },
];

export const AI_INSIGHTS = [
  {
    id: 1,
    type: "opportunity",
    title: "Revenue Opportunity Detected",
    description: "3 enterprise leads showing buying signals. Estimated value: $186,000. Recommend immediate outreach with custom proposals.",
    priority: "high",
    icon: "TrendingUp",
  },
  {
    id: 2,
    type: "warning",
    title: "Churn Risk Alert",
    description: "2 accounts showing decreased engagement over the past 14 days. Schedule retention calls to prevent $54,000 in annual revenue loss.",
    priority: "high",
    icon: "AlertTriangle",
  },
  {
    id: 3,
    type: "optimization",
    title: "Workflow Optimization",
    description: "Your lead response time averages 4.2 hours. Reducing to under 1 hour could increase conversion by 21% based on industry benchmarks.",
    priority: "medium",
    icon: "Zap",
  },
  {
    id: 4,
    type: "insight",
    title: "Best Performing Channel",
    description: "Referral leads convert at 38% vs. 12% for paid ads. Consider launching a referral program to capitalize on this trend.",
    priority: "medium",
    icon: "BarChart3",
  },
];

export const ACTIVITY_TIMELINE = [
  { id: 1, action: "New lead added", detail: "Acme Corp — $45,000 opportunity", time: "2 min ago", icon: "UserPlus", color: "emerald" },
  { id: 2, action: "Deal closed", detail: "TechVision Inc — $32,000", time: "1 hour ago", icon: "CheckCircle", color: "cyan" },
  { id: 3, action: "AI insight generated", detail: "Revenue opportunity: 3 enterprise leads", time: "2 hours ago", icon: "Brain", color: "indigo" },
  { id: 4, action: "Follow-up sent", detail: "Automated WhatsApp to Global Systems", time: "3 hours ago", icon: "MessageCircle", color: "emerald" },
  { id: 5, action: "Meeting scheduled", detail: "Demo call with NextGen Solutions", time: "5 hours ago", icon: "Calendar", color: "purple" },
  { id: 6, action: "Website generated", detail: "AI-built landing page for client", time: "6 hours ago", icon: "Globe", color: "rose" },
  { id: 7, action: "Lead scored", detail: "Quantum Labs scored 92/100", time: "8 hours ago", icon: "Target", color: "amber" },
  { id: 8, action: "Report exported", detail: "Monthly performance report Q2", time: "1 day ago", icon: "FileText", color: "cyan" },
];

export const PIPELINE_STAGES = [
  {
    name: "Discovery",
    leads: [
      { id: 1, name: "BlueStar Inc", value: "$18,000", score: 45, daysInStage: 3 },
      { id: 2, name: "Nova Digital", value: "$25,000", score: 52, daysInStage: 5 },
    ],
  },
  {
    name: "Qualification",
    leads: [
      { id: 3, name: "DataStream AI", value: "$55,000", score: 71, daysInStage: 2 },
      { id: 4, name: "CloudPeak", value: "$22,000", score: 68, daysInStage: 4 },
      { id: 5, name: "Apex Systems", value: "$38,000", score: 65, daysInStage: 1 },
    ],
  },
  {
    name: "Proposal",
    leads: [
      { id: 6, name: "Global Systems", value: "$68,000", score: 82, daysInStage: 3 },
      { id: 7, name: "NextGen Solutions", value: "$28,000", score: 76, daysInStage: 6 },
    ],
  },
  {
    name: "Negotiation",
    leads: [
      { id: 8, name: "Quantum Labs", value: "$78,000", score: 92, daysInStage: 2 },
      { id: 9, name: "SkyBridge Tech", value: "$41,000", score: 85, daysInStage: 4 },
    ],
  },
  {
    name: "Closed Won",
    leads: [
      { id: 10, name: "Acme Corp", value: "$45,000", score: 94, daysInStage: 0 },
      { id: 11, name: "TechVision Inc", value: "$32,000", score: 87, daysInStage: 0 },
    ],
  },
];

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Analytics", href: "/dashboard/analytics", icon: "BarChart3" },
  { label: "CRM", href: "/dashboard/crm", icon: "Users" },
  { label: "Leads", href: "/dashboard/leads", icon: "Target" },
  { label: "AI Insights", href: "/dashboard/insights", icon: "Brain" },
  { label: "AI Chatbot", href: "/dashboard/chatbot", icon: "Bot" },
  { label: "Website Builder", href: "/dashboard/website-builder", icon: "Globe" },
  { label: "Automation", href: "/dashboard/automation", icon: "Workflow" },
  { label: "Invoices", href: "/dashboard/invoices", icon: "FileText" },
  { label: "Settings", href: "/dashboard/settings", icon: "Settings" },
];

export const TRUST_BADGES = [
  "TechScale AI", "FinFlow Labs", "CloudNova", "DataPulse", "Nextera", "Quantum Retail",
];
