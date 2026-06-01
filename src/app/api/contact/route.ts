import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { intent, name, email, message } = body;

    // Simple backend validation
    if (!name || name.trim() === "") {
      return NextResponse.json(
        { success: false, error: "Name is required." },
        { status: 400 }
      );
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: "A valid email address is required." },
        { status: 400 }
      );
    }

    if (!intent || intent === "") {
      return NextResponse.json(
        { success: false, error: "Please select your primary intent." },
        { status: 400 }
      );
    }

    // Simulate network delay to demonstrate loading states in the UI (ViewModel)
    await new Promise((resolve) => setTimeout(resolve, 1200));

    // Log the contact details to simulate receiving an email
    console.log("==========================================");
    console.log("MOCK EMAIL RECEIVED - THE WELL EMPOWERMENT");
    console.log("==========================================");
    console.log(`Timestamp: ${new Date().toISOString()}`);
    console.log(`Intent:    ${intent.toUpperCase()}`);
    console.log(`Name:      ${name}`);
    console.log(`Email:     ${email}`);
    console.log(`Message:   ${message || "(None provided)"}`);
    console.log("==========================================");

    return NextResponse.json({
      success: true,
      message: `Thank you for reaching out, ${name}! Your request for "${intent}" has been received. Our team will contact you soon.`,
    });
  } catch (error: any) {
    console.error("API error:", error);
    return NextResponse.json(
      { success: false, error: "An internal server error occurred." },
      { status: 500 }
    );
  }
}
