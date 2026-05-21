import { NextRequest, NextResponse } from "next/server";

// AI insights engine — generates business recommendations
// In production, this would use OpenAI API with business context
function generateInsights(context: string) {
  const insights = [
    {
      type: "opportunity",
      title: "Revenue Opportunity Detected",
      description: `Based on current trends, 3 enterprise leads are showing strong buying signals. Estimated combined value: $186,000. Recommended action: Schedule personalized demo calls within the next 48 hours.`,
      priority: "high",
      confidence: 0.94,
      impact: "$186,000",
    },
    {
      type: "warning",
      title: "Churn Risk — Immediate Action Required",
      description: `2 accounts (DataStream AI, CloudPeak) have shown 60% decrease in platform engagement over the past 14 days. This pattern historically leads to churn within 30 days. Schedule retention calls immediately.`,
      priority: "high",
      confidence: 0.87,
      impact: "$54,000/year",
    },
    {
      type: "optimization",
      title: "Lead Response Time Optimization",
      description: `Your average lead response time is 4.2 hours. Industry benchmark data suggests reducing this to under 1 hour could increase conversion rates by 21%. Consider implementing automated initial outreach.`,
      priority: "medium",
      confidence: 0.82,
      impact: "+21% conversion",
    },
    {
      type: "insight",
      title: "Channel Performance Analysis",
      description: `Referral leads convert at 38% vs 12% for paid ads and 18% for organic. ROI on referral program investment is 340%. Recommendation: Launch a structured referral program with incentive tiers.`,
      priority: "medium",
      confidence: 0.91,
      impact: "+340% ROI",
    },
    {
      type: "forecast",
      title: "Q3 Revenue Projection",
      description: `Based on current pipeline ($423K), historical win rates (34.2%), and seasonal patterns, projected Q3 revenue is $1.28M (±$120K). This represents 18.6% growth vs Q2.`,
      priority: "low",
      confidence: 0.79,
      impact: "$1.28M projected",
    },
  ];

  return insights;
}

export async function POST(request: NextRequest) {
  try {
    const { context, type } = await request.json();

    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const insights = generateInsights(context || "general");

    return NextResponse.json({
      success: true,
      insights: type ? insights.filter((i) => i.type === type) : insights,
      generated_at: new Date().toISOString(),
      model: "neurobiz-insights-v2",
    });
  } catch {
    return NextResponse.json(
      { detail: "Failed to generate insights" },
      { status: 500 }
    );
  }
}
