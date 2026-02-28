import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "@/lib/db";
import { hashPassword, generateToken, generateRefreshToken, setAuthCookies } from "@/lib/auth";
import { UserRole } from "@prisma/client";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(9, "Invalid phone number"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  role: z.enum(["CLIENT", "COLLECTOR", "ADMIN"]),
  serviceArea: z.string().optional(),
  vehicleInfo: z.string().optional(),
  licenseNumber: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = registerSchema.parse(body);

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: validatedData.email },
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: "Email already registered" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(validatedData.password);

    // Create user with role
    const user = await prisma.user.create({
      data: {
        email: validatedData.email,
        password: hashedPassword,
        name: validatedData.name,
        phone: validatedData.phone,
        role: validatedData.role,
      },
    });

    // Create role-specific profile
    if (validatedData.role === "CLIENT") {
      await prisma.client.create({
        data: {
          userId: user.id,
        },
      });
    } else if (validatedData.role === "COLLECTOR") {
      await prisma.collector.create({
        data: {
          userId: user.id,
          serviceArea: validatedData.serviceArea || "General",
          vehicleInfo: validatedData.vehicleInfo,
          licenseNumber: validatedData.licenseNumber,
        },
      });
    } else if (validatedData.role === "ADMIN") {
      // Admin accounts are created directly in database
      // This endpoint shouldn't allow admin registration in production
    }

    // Generate tokens
    const token = generateToken(user.id, user.role);
    const refreshToken = generateRefreshToken(user.id);

    // Set cookies
    await setAuthCookies(token, refreshToken);

    return NextResponse.json({
      success: true,
      data: {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      },
      message: "Registration successful",
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: error.issues[0].message },
        { status: 400 }
      );
    }
    console.error("Registration error:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
