import { NextResponse } from "next/server"
import mongoose from "mongoose"
import dbConnect from "@/lib/db"
import video from "@/Modals/video.js"

export async function GET(_request, { params }) {
  try {
    const { id } = await params
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid video id" }, { status: 400 })
    }
    await dbConnect()
    const doc = await video.findById(id)
    if (!doc) {
      return NextResponse.json({ error: "Video not found" }, { status: 404 })
    }
    return NextResponse.json(doc, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}
