import { NextRequest, NextResponse } from "next/server";

// Shared user store (in production, use MongoDB)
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
  const payload = { userId, exp: Date.now() + 86400000 };
  return btoa(JSON.stringify(payload));
}

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { detail: "All fields are required" },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { detail: "Password must be at least 8 characters" },
        { status: 400 }
      );
    }

    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      return NextResponse.json(
        { detail: "An account with this email already exists" },
        { status: 409 }
      );
    }

    const newUser = {
      id: String(users.length + 1),
      name,
      email,
      password,
      role: "user",
    };
    users.push(newUser);

    const token = generateToken(newUser.id);

    return NextResponse.json({
      access_token: token,
      token_type: "bearer",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch {
    return NextResponse.json(
      { detail: "Internal server error" },
      { status: 500 }
    );
  }
}
