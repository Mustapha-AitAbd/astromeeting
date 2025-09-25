import { type NextRequest, NextResponse } from "next/server"

// Mock user database (in real app, use MongoDB)
const users: any[] = []

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, firstName, lastName, dateOfBirth, placeOfBirth, gender, preferences } = body

    // Check if user already exists
    const existingUser = users.find((user) => user.email === email)
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 })
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      email,
      password, // In real app, hash this password
      firstName,
      lastName,
      dateOfBirth,
      placeOfBirth,
      gender,
      preferences,
      phoneVerified: false,
      createdAt: new Date().toISOString(),
    }

    users.push(newUser)

    return NextResponse.json(
      {
        message: "User created successfully",
        userId: newUser.id,
      },
      { status: 201 },
    )
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
