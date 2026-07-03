import { NextResponse } from "next/server"
import mongoose from "mongoose"
import dbConnect from "@/lib/db"
import comment from "@/Modals/comment.js"

export async function GET(request, { params }) {
  try {
    await dbConnect()
    const { id: videoId } = await params
    if (!mongoose.Types.ObjectId.isValid(videoId)) {
      return NextResponse.json([], { status: 200 })
    }
    const comments = await comment.find({ videoid: videoId }).sort({ createdAt: -1 })
    return NextResponse.json(comments, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}
