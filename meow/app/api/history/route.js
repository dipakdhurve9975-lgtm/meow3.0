import { NextResponse } from "next/server"
import mongoose from "mongoose"
import dbConnect from "@/lib/db"
import history from "@/Modals/history.js"
import video from "@/Modals/video.js"
import users from "@/Modals/Auth.js"
import { resolveUserFromBody, resolveUserFromRequest } from "@/lib/user-identity"

export async function GET(request) {
  try {
    await dbConnect()
    const user = await resolveUserFromRequest(request)
    if (!user) {
      return NextResponse.json([], { status: 200 })
    }
    const historyvideos = await history
      .find({ viewer: user._id })
      .populate({ path: "videoid", model: "videofiles" })
      .sort({ createdAt: -1 })
      .exec()
    return NextResponse.json(historyvideos, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await dbConnect()
    const body = await request.json()
    const user = await resolveUserFromBody(body)
    const videoId = body.videoId || body.videoid
    if (!user) {
      return NextResponse.json({ error: "User unavailable" }, { status: 401 })
    }
    if (!mongoose.Types.ObjectId.isValid(videoId)) {
      return NextResponse.json({ error: "Invalid video id" }, { status: 400 })
    }
    await history.create({ viewer: user._id, videoid: videoId })
    await video.findByIdAndUpdate(videoId, { $inc: { views: 1 } })
    await users.findByIdAndUpdate(user._id, {
      $addToSet: { history: videoId },
    })
    return NextResponse.json({ history: true }, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}
