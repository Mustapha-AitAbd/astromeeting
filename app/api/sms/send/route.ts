import { type NextRequest, NextResponse } from "next/server"

// Mock SMS verification codes storage
const verificationCodes = new Map<string, string>()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { phoneNumber } = body

    // Generate random 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString()

    // Store code (in real app, use Redis or database with expiration)
    verificationCodes.set(phoneNumber, code)

    // In real app, send SMS using service like Twilio
    console.log(`SMS Code for ${phoneNumber}: ${code}`)

    return NextResponse.json(
      {
        message: "Verification code sent",
        // In development, return code for testing
        code: process.env.NODE_ENV === "development" ? code : undefined,
      },
      { status: 200 },
    )
  } catch (error) {
    return NextResponse.json({ error: "Failed to send SMS" }, { status: 500 })
  }
}
