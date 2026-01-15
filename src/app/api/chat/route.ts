import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { message, sessionId } = await request.json();

    if (!message || !sessionId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const response = await fetch("https://nateherk.app.n8n.cloud/webhook/fitness-coach", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, sessionId }),
    });

    if (!response.ok) {
      throw new Error(`Webhook error: ${response.status}`);
    }

    const responseText = await response.text();

    // Parse the response - n8n returns JSON with an "output" field
    let aiResponse: string;
    try {
      const parsed = JSON.parse(responseText);
      aiResponse = parsed.output || responseText;
    } catch {
      // If it's not JSON, use the raw text
      aiResponse = responseText;
    }

    return NextResponse.json({
      success: true,
      response: aiResponse,
    });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { error: "Failed to get response from coach" },
      { status: 500 }
    );
  }
}
