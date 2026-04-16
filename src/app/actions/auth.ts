"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { createSession, destroySession, createAdminSession, destroyAdminSession } from "@/lib/auth";

interface AuthResult {
  success: boolean;
  error?: string;
}

export async function signup(formData: FormData): Promise<AuthResult> {
  const name = formData.get("name") as string;
  const email = (formData.get("email") as string)?.toLowerCase().trim();
  const password = formData.get("password") as string;

  if (!name || !email || !password) {
    return { success: false, error: "All fields are required" };
  }

  if (password.length < 6) {
    return { success: false, error: "Password must be at least 6 characters" };
  }

  try {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return { success: false, error: "An account with this email already exists" };
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        authProvider: "email",
        role: "user",
        tier: "free",
      },
    });

    await createSession(user);
    return { success: true };
  } catch (err) {
    console.error("[signup] Error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    if (message.includes("column") || message.includes("relation") || message.includes("does not exist")) {
      return { success: false, error: "Database schema needs updating. Please contact support or run the setup endpoint." };
    }
    if (message.includes("connect") || message.includes("ECONNREFUSED") || message.includes("timeout")) {
      return { success: false, error: "Unable to reach the database. Please try again in a moment." };
    }
    if (message.includes("unique") || message.includes("duplicate")) {
      return { success: false, error: "An account with this email already exists." };
    }
    return { success: false, error: "Something went wrong. Please try again." };
  }
}

export async function login(formData: FormData): Promise<AuthResult> {
  const email = (formData.get("email") as string)?.toLowerCase().trim();
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { success: false, error: "Email and password are required" };
  }

  try {
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !user.passwordHash) {
      return { success: false, error: "Invalid email or password" };
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      return { success: false, error: "Invalid email or password" };
    }

    await createSession(user);
    return { success: true };
  } catch (err) {
    console.error("[login] Error:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    if (message.includes("column") || message.includes("relation") || message.includes("does not exist")) {
      return { success: false, error: "Database schema needs updating. Please contact support." };
    }
    if (message.includes("connect") || message.includes("ECONNREFUSED") || message.includes("timeout")) {
      return { success: false, error: "Unable to reach the database. Please try again in a moment." };
    }
    return { success: false, error: "Something went wrong. Please try again." };
  }
}

export async function logout(): Promise<void> {
  await destroySession();
}

export async function adminLogin(formData: FormData): Promise<AuthResult> {
  const password = (formData.get("password") as string)?.trim();

  if (!password) {
    return { success: false, error: "Password is required" };
  }

  const adminPassword = (process.env.ADMIN_PASSWORD || "RateCompare@Admin2026").trim();

  if (password !== adminPassword) {
    console.error("[adminLogin] Password mismatch. Input length:", password.length, "Expected length:", adminPassword.length);
    return { success: false, error: "Invalid admin password" };
  }

  await createAdminSession();
  return { success: true };
}

export async function adminLogout(): Promise<void> {
  await destroyAdminSession();
}
