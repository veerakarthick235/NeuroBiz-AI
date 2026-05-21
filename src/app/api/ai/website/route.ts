import { NextRequest, NextResponse } from "next/server";

// AI Website Generator — generates HTML/CSS landing page from description
function generateWebsite(prompt: string): { html: string; title: string; sections: string[] } {
  const lower = prompt.toLowerCase();

  let businessType = "Business";
  let primaryColor = "#6366f1";
  let heroTitle = "Welcome to Our Business";
  let heroSubtitle = "Professional services tailored for you";
  let services: Array<{ name: string; desc: string }> = [];

  if (lower.includes("salon") || lower.includes("beauty") || lower.includes("spa")) {
    businessType = "Beauty Salon";
    primaryColor = "#ec4899";
    heroTitle = "Your Beauty, Our Passion";
    heroSubtitle = "Premium salon services that make you shine";
    services = [
      { name: "Hair Styling", desc: "Expert cuts, colors, and treatments" },
      { name: "Nail Art", desc: "Manicures, pedicures, and nail designs" },
      { name: "Skin Care", desc: "Facials, peels, and rejuvenation" },
      { name: "Makeup", desc: "Bridal, party, and everyday looks" },
    ];
  } else if (lower.includes("restaurant") || lower.includes("food") || lower.includes("cafe")) {
    businessType = "Restaurant";
    primaryColor = "#f59e0b";
    heroTitle = "A Culinary Experience";
    heroSubtitle = "Fresh ingredients, bold flavors, unforgettable dining";
    services = [
      { name: "Dine In", desc: "Elegant dining atmosphere" },
      { name: "Takeaway", desc: "Fresh meals ready to go" },
      { name: "Catering", desc: "Events and private functions" },
      { name: "Delivery", desc: "To your door in 30 minutes" },
    ];
  } else if (lower.includes("gym") || lower.includes("fitness")) {
    businessType = "Fitness Center";
    primaryColor = "#10b981";
    heroTitle = "Transform Your Body";
    heroSubtitle = "State-of-the-art equipment and expert trainers";
    services = [
      { name: "Personal Training", desc: "1-on-1 expert guidance" },
      { name: "Group Classes", desc: "Yoga, HIIT, CrossFit & more" },
      { name: "Nutrition Plans", desc: "Custom meal plans" },
      { name: "Recovery", desc: "Sauna, massage & physiotherapy" },
    ];
  } else {
    services = [
      { name: "Consulting", desc: "Expert business advisory" },
      { name: "Development", desc: "Custom solutions built for you" },
      { name: "Support", desc: "24/7 dedicated assistance" },
      { name: "Analytics", desc: "Data-driven insights" },
    ];
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${businessType} — Professional Services</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', system-ui, sans-serif; color: #1a1a2e; background: #ffffff; }
    .hero {
      min-height: 80vh; display: flex; align-items: center; justify-content: center;
      background: linear-gradient(135deg, ${primaryColor}15, ${primaryColor}05);
      text-align: center; padding: 4rem 2rem;
    }
    .hero h1 { font-size: 3.5rem; font-weight: 800; margin-bottom: 1rem; color: #1a1a2e; }
    .hero p { font-size: 1.25rem; color: #666; max-width: 600px; margin: 0 auto 2rem; }
    .hero .cta {
      display: inline-block; padding: 1rem 2.5rem; background: ${primaryColor};
      color: white; border-radius: 12px; text-decoration: none; font-weight: 600;
      font-size: 1rem; transition: transform 0.2s; cursor: pointer;
    }
    .hero .cta:hover { transform: translateY(-2px); }
    .services { padding: 6rem 2rem; max-width: 1200px; margin: 0 auto; }
    .services h2 { text-align: center; font-size: 2.5rem; margin-bottom: 3rem; }
    .services-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; }
    .service-card {
      padding: 2rem; border-radius: 16px; border: 1px solid #eee;
      transition: all 0.3s; background: white;
    }
    .service-card:hover { border-color: ${primaryColor}40; box-shadow: 0 10px 40px rgba(0,0,0,0.08); transform: translateY(-4px); }
    .service-card h3 { font-size: 1.25rem; margin-bottom: 0.5rem; color: ${primaryColor}; }
    .service-card p { color: #666; line-height: 1.6; }
    .testimonials { padding: 6rem 2rem; background: #f8f9fa; text-align: center; }
    .testimonials h2 { font-size: 2.5rem; margin-bottom: 3rem; }
    .testimonial { max-width: 600px; margin: 0 auto; font-style: italic; color: #555; font-size: 1.1rem; line-height: 1.8; }
    .testimonial .author { margin-top: 1rem; font-style: normal; font-weight: 600; color: #333; }
    .contact { padding: 6rem 2rem; max-width: 600px; margin: 0 auto; text-align: center; }
    .contact h2 { font-size: 2.5rem; margin-bottom: 1rem; }
    .contact p { color: #666; margin-bottom: 2rem; }
    .contact form { display: flex; flex-direction: column; gap: 1rem; }
    .contact input, .contact textarea {
      padding: 1rem; border: 1px solid #ddd; border-radius: 12px;
      font-size: 1rem; outline: none; transition: border-color 0.2s;
    }
    .contact input:focus, .contact textarea:focus { border-color: ${primaryColor}; }
    .contact button {
      padding: 1rem; background: ${primaryColor}; color: white;
      border: none; border-radius: 12px; font-size: 1rem;
      font-weight: 600; cursor: pointer; transition: opacity 0.2s;
    }
    .contact button:hover { opacity: 0.9; }
    footer {
      padding: 3rem 2rem; text-align: center; background: #1a1a2e;
      color: rgba(255,255,255,0.5); font-size: 0.875rem;
    }
  </style>
</head>
<body>
  <section class="hero">
    <div>
      <h1>${heroTitle}</h1>
      <p>${heroSubtitle}</p>
      <a class="cta" href="#contact">Get Started</a>
    </div>
  </section>
  <section class="services">
    <h2>Our Services</h2>
    <div class="services-grid">
      ${services.map((s) => `<div class="service-card"><h3>${s.name}</h3><p>${s.desc}</p></div>`).join("\n      ")}
    </div>
  </section>
  <section class="testimonials">
    <h2>What Our Clients Say</h2>
    <div class="testimonial">
      "Absolutely outstanding service. The team went above and beyond to deliver exactly what we needed. Highly recommend to anyone looking for quality."
      <div class="author">— Sarah M., Happy Customer</div>
    </div>
  </section>
  <section class="contact" id="contact">
    <h2>Get In Touch</h2>
    <p>Ready to get started? Send us a message and we'll respond within 24 hours.</p>
    <form>
      <input type="text" placeholder="Your Name" required>
      <input type="email" placeholder="Your Email" required>
      <textarea rows="4" placeholder="Your Message" required></textarea>
      <button type="submit">Send Message</button>
    </form>
  </section>
  <footer>
    <p>&copy; 2026 ${businessType}. All rights reserved. Built with NeuroBiz AI.</p>
  </footer>
</body>
</html>`;

  return {
    html,
    title: `${businessType} — Website`,
    sections: ["Hero", "Services", "Testimonials", "Contact", "Footer"],
  };
}

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { detail: "Prompt is required" },
        { status: 400 }
      );
    }

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const result = generateWebsite(prompt);

    return NextResponse.json({
      success: true,
      ...result,
      model: "neurobiz-webgen-v1",
      generated_at: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { detail: "Failed to generate website" },
      { status: 500 }
    );
  }
}
