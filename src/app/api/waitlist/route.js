import { NextResponse } from "next/server";
import { addToWaitlist, initDatabase } from "@/lib/db";
import emailService from "@/lib/email_updated";

let dbInitialized = false;

export async function POST(request) {
  try {
    if (!dbInitialized) {
      await initDatabase();
      dbInitialized = true;
    }

    const { email } = await request.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid email is required" },
        { status: 400 }
      );
    }

    const cleanEmail = email.toLowerCase().trim();
    const result = await addToWaitlist(cleanEmail);

    if (result.success) {
      // Send welcome email (don't block the response if email fails)
      await emailService.sendWaitlistWelcomeEmail(cleanEmail);

      await emailService.sendWaitlistNotificationEmail(
        "user@example.com",
        email
      );

      return NextResponse.json(
        { message: "Successfully added to waitlist" },
        { status: 201 }
      );
    }

    return NextResponse.json({ error: result.error }, { status: 400 });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
