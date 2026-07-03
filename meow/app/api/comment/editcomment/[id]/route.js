import { NextResponse } from "next/server"
import mongoose from "mongoose"
import dbConnect from "@/lib/db"
import comment from "@/Modals/comment.js"
import { resolveUserFromBody } from "@/lib/user-identity.js"

export async function POST(request, { params }) {
  try {
    await dbConnect()
    const { id } = await params
    const body = await request.json()
    const userRecord = await resolveUserFromBody(body)
    if (!userRecord) {
      return NextResponse.json({ error: "User unavailable" }, { status: 401 })
    }
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Comment unavailable" }, { status: 404 })
    }

    const existing = await comment.findById(id)
    if (!existing) {
      return NextResponse.json({ error: "Comment unavailable" }, { status: 404 })
    }
    if (String(existing.userid) !== String(userRecord._id)) {
      return NextResponse.json({ error: "Not allowed" }, { status: 403 })
    }

    const { commentbody } = body
    const updated = await comment.findByIdAndUpdate(
      id,
      { $set: { commentbody } },
      { new: true }
    )
    return NextResponse.json(updated, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}
