import { NextRequest, NextResponse } from "next/server";

// AI Chatbot endpoint — simulates context-aware AI responses
const businessContext = {
  companyMetrics: {
    totalRevenue: 284520,
    activeCustomers: 2847,
    conversionRate: 24.8,
    growthRate: 18.6,
  },
  recentActivity: [
    "New lead: Acme Corp ($45K opportunity)",
    "Deal closed: TechVision Inc ($32K)",
    "3 high-priority leads flagged",
  ],
};

function generateAIResponse(message: string): string {
  const lower = message.toLowerCase();

  if (lower.includes("revenue") || lower.includes("sales")) {
    return `Based on your current data, total revenue stands at $284,520 with a 12.5% month-over-month growth rate. Your Q3 projection is $1.28M.\n\n**Key insights:**\n- Referral channel drives 38% conversion (highest performing)\n- 3 enterprise leads worth $186K are showing buying signals\n- Average deal size increased 15% this quarter\n\nWould you like me to generate a detailed revenue forecast or identify optimization opportunities?`;
  }

  if (lower.includes("lead") || lower.includes("conversion")) {
    return `Your lead pipeline currently has 847 active leads across 5 stages:\n\n| Stage | Leads | Value |\n|-------|-------|-------|\n| Discovery | 2 | $43K |\n| Qualification | 3 | $115K |\n| Proposal | 2 | $96K |\n| Negotiation | 2 | $119K |\n| Closed Won | 2 | $77K |\n\n**AI Recommendations:**\n- Focus on Quantum Labs (score: 92) and Acme Corp (score: 94) — highest conversion probability\n- 2 leads in Qualification stage are at risk of going cold\n- Consider automated WhatsApp follow-ups for warm leads`;
  }

  if (lower.includes("customer") || lower.includes("churn")) {
    return `Customer health analysis:\n\n✅ **Healthy:** 2,645 customers (93%) — Active engagement\n⚠️ **At Risk:** 142 customers (5%) — Declining usage\n🔴 **Critical:** 60 customers (2%) — No activity in 14+ days\n\n**Churn Prevention Actions:**\n1. Schedule retention calls for 2 high-value at-risk accounts ($54K annual value)\n2. Launch re-engagement email campaign for declining usage segment\n3. Offer loyalty incentives to critical accounts`;
  }

  if (lower.includes("help") || lower.includes("what can")) {
    return `I'm your AI business assistant! Here's what I can help with:\n\n🔍 **Analytics** — Revenue trends, forecasts, and performance metrics\n👥 **CRM** — Lead management, customer insights, and follow-up suggestions\n📊 **Reports** — Generate custom reports and data visualizations\n🤖 **Automation** — Set up workflows, reminders, and WhatsApp sequences\n🌐 **Website** — Generate AI-powered landing pages\n💡 **Strategy** — Business recommendations and optimization ideas\n\nTry asking: "Show me revenue trends" or "Which leads should I focus on?"`;
  }

  return `Great question! Based on your business data, here are my observations:\n\n📈 **Performance Summary:**\n- Revenue: $284.5K (+12.5% MoM)\n- Active Customers: 2,847 (+8.3%)\n- Conversion Rate: 24.8% (+3.2%)\n\n**Top 3 Recommendations:**\n1. Prioritize follow-ups with Quantum Labs and SkyBridge Tech — both scored 85+ on lead scoring\n2. Your WhatsApp automation is performing 2.3x better than email for warm leads\n3. Consider launching a referral program — referral leads convert at 3x the rate of paid ads\n\nWhat specific area would you like me to dive deeper into?`;
}

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory } = await request.json();

    if (!message) {
      return NextResponse.json(
        { detail: "Message is required" },
        { status: 400 }
      );
    }

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 800));

    const response = generateAIResponse(message);

    return NextResponse.json({
      success: true,
      response,
      context: businessContext,
      model: "neurobiz-chat-v2",
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { detail: "Failed to generate response" },
      { status: 500 }
    );
  }
}
