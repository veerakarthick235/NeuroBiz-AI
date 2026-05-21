import { NextRequest, NextResponse } from "next/server";

// In-memory user store for demo (replace with MongoDB in production)
const users: Array<{ id: string; name: string; email: string; password: string; role: string }> = [
  {
    id: "1",
    name: "Demo User",
    email: "demo@neurobiz.ai",
    password: "demo1234",
    role: "admin",
  },
];

function generateToken(userId: string): string {
  // Simple JWT-like token for demo purposes
  const payload = { userId, exp: Date.now() + 86400000 }; // 24h expiry
  return btoa(JSON.stringify(payload));
}

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { detail: "Email and password are required" },
        { status: 400 }
      );
    }

    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      return NextResponse.json(
        { detail: "Invalid email or password" },
        { status: 401 }
      );
    }

    const token = generateToken(user.id);

    return NextResponse.json({
      access_token: token,
      token_type: "bearer",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch {
    return NextResponse.json(
      { detail: "Internal server error" },
      { status: 500 }
    );
  }
}
