import { NextResponse } from "next/server"
import mongoose from "mongoose"
import dbConnect from "@/lib/db"
import users from "@/Modals/Auth.js"

export async function PATCH(request, { params }) {
  try {
    await dbConnect()
    const body = await request.json()
    const { id } = await params
    const channelname = body.channelname
    const description = body.description

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "User unavailable..." }, { status: 400 })
    }

    const updatedata = await users.findByIdAndUpdate(
      id,
      { $set: { channelname, description } },
      { new: true }
    )

    return NextResponse.json(updatedata, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}
