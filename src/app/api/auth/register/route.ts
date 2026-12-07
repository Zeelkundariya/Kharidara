import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { hashPassword } from "@/lib/auth/password";
import { UserModel } from "@/lib/db/models/User";
import { connectDB } from "@/lib/db/mongoose";

const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address")
    .endsWith("@gmail.com", "Email must end with @gmail.com"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100, "Password is too long"),
});

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const firstMessage =
      Object.values(fieldErrors).flat()[0] || "Invalid registration details.";
    return NextResponse.json(
      { error: firstMessage, details: fieldErrors },
      { status: 400 }
    );
  }

  try {
    await connectDB();
    const existing = await UserModel.findOne({ email: parsed.data.email });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this @gmail.com address already exists." },
        { status: 409 }
      );
    }

    const hashedPassword = await hashPassword(parsed.data.password);
    const created = await UserModel.create({
      name: parsed.data.name,
      email: parsed.data.email,
      password: hashedPassword,
      role: "USER",
      provider: "credentials",
    });

    return NextResponse.json(
      {
        id: String(created._id),
        name: created.name,
        email: created.email,
        role: created.role,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/auth/register failed:", error);
    return NextResponse.json(
      { error: "Unable to create account right now." },
      { status: 500 }
    );
  }
}
