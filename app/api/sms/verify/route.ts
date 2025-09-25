import { type NextRequest, NextResponse } from "next/server"

// Mock SMS verification codes storage
const verificationCodes = new Map<string, string>()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { phoneNumber, code } = body

    // Check if code matches
    const storedCode = verificationCodes.get(phoneNumber)
    if (!storedCode || storedCode !== code) {
      return NextResponse.json({ error: "Invalid verification code" }, { status: 400 })
    }

    // Remove used code
    verificationCodes.delete(phoneNumber)

    return NextResponse.json(
      {
        message: "Phone number verified successfully",
      },
      { status: 200 },
    )
  } catch (error) {
    return NextResponse.json({ error: "Verification failed" }, { status: 500 })
  }
}
