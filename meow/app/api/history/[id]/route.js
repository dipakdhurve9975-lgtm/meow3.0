import { NextResponse } from "next/server"
import mongoose from "mongoose"
import dbConnect from "@/lib/db"
import history from "@/Modals/history.js"
import video from "@/Modals/video.js"
import users from "@/Modals/Auth.js"
import { resolveUser, resolveUserFromBody } from "@/lib/user-identity.js"

export async function GET(request, { params }) {
  try {
    await dbConnect()
    const { id: userId } = await params
    const userRecord = await resolveUser(userId)
    if (!userRecord) {
      console.log("[history GET]", { incomingId: userId, resolved: null, count: 0 })
      return NextResponse.json([], { status: 200 })
    }
    const historyvideos = await history
      .find({ viewer: userRecord._id })
      .populate({ path: "videoid", model: "videofiles" })
      .sort({ createdAt: -1 })
      .exec()
    console.log("[history GET]", {
      incomingId: userId,
      resolved: String(userRecord._id),
      count: historyvideos.length,
    })
    return NextResponse.json(historyvideos, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}

export async function POST(request, { params }) {
  try {
    await dbConnect()
    const { id: videoId } = await params
    const body = await request.json()
    const userRecord = await resolveUserFromBody(body)
    if (!userRecord) {
      return NextResponse.json({ error: "User unavailable" }, { status: 401 })
    }
    if (!mongoose.Types.ObjectId.isValid(videoId)) {
      return NextResponse.json({ error: "Invalid video id" }, { status: 400 })
    }

    await history.create({ viewer: userRecord._id, videoid: videoId })
    await video.findByIdAndUpdate(videoId, { $inc: { views: 1 } })
    await users.findByIdAndUpdate(userRecord._id, {
      $addToSet: { history: videoId },
    })
    return NextResponse.json({ history: true }, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}
