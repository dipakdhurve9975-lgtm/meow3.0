import { NextResponse } from "next/server"
import dbConnect from "@/lib/db"
import users from "@/Modals/Auth.js"

export async function POST(request) {
  try {
    await dbConnect()
    const body = await request.json()
    const email = body.email
    const name = body.name
    const image = body.image
    const firebaseUid = body.firebaseUid || body.uid

    const existingUser = await users.findOne(
      firebaseUid ? { $or: [{ firebaseUid }, { email }] } : { email }
    )

    if (!existingUser) {
      const newUser = await users.create({ email, name, image, firebaseUid })
      return NextResponse.json({ result: newUser }, { status: 201 })
    }

    existingUser.name = name || existingUser.name

    if (image && existingUser.image !== image) {
      existingUser.image = image
    }

    if (firebaseUid && existingUser.firebaseUid !== firebaseUid) {
      existingUser.firebaseUid = firebaseUid
    }

    await existingUser.save()

    return NextResponse.json({ result: existingUser }, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "Something went wrong" },
      { status: 500 }
    )
  }
}
