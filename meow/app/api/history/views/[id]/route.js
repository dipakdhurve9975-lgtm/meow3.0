import { NextResponse } from "next/server"
import mongoose from "mongoose"
import dbConnect from "@/lib/db"
import video from "@/Modals/video.js"

export async function POST(request, { params }) {
  try {
    await dbConnect()
    const { id: videoId } = await params
    if (!mongoose.Types.ObjectId.isValid(videoId)) {
      return NextResponse.json({ error: "Invalid video id" }, { status: 400 })
    }
    await video.findByIdAndUpdate(videoId, { $inc: { views: 1 } })
    return NextResponse.json({ views: true }, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}
