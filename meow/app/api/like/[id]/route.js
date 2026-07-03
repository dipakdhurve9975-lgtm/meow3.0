import { NextResponse } from "next/server"
import mongoose from "mongoose"
import dbConnect from "@/lib/db"
import like from "@/Modals/like.js"
import video from "@/Modals/video.js"
import users from "@/Modals/Auth.js"
import { resolveUser, resolveUserFromBody } from "@/lib/user-identity.js"

export async function GET(request, { params }) {
  try {
    await dbConnect()
    const { id: userId } = await params
    const userRecord = await resolveUser(userId)
    if (!userRecord) {
      console.log("[like GET]", { incomingId: userId, resolved: null, count: 0 })
      return NextResponse.json([], { status: 200 })
    }
    const likedvideos = await like
      .find({ viewer: userRecord._id })
      .populate({ path: "videoid", model: "videofiles" })
      .exec()
    console.log("[like GET]", {
      incomingId: userId,
      resolved: String(userRecord._id),
      count: likedvideos.length,
    })
    return NextResponse.json(likedvideos, { status: 200 })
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

    const existinglike = await like.findOne({ viewer: userRecord._id, videoid: videoId })

    if (existinglike) {
      await like.findByIdAndDelete(existinglike._id)
      await video.findByIdAndUpdate(videoId, {
        $inc: { Like: -1 },
        $pull: { likes: userRecord._id },
      })
      await users.findByIdAndUpdate(userRecord._id, {
        $pull: { likedVideos: videoId },
      })
      return NextResponse.json({ liked: false }, { status: 200 })
    }

    await like.create({ viewer: userRecord._id, videoid: videoId })
    await video.findByIdAndUpdate(videoId, {
      $inc: { Like: 1 },
      $addToSet: { likes: userRecord._id },
    })
    await users.findByIdAndUpdate(userRecord._id, {
      $addToSet: { likedVideos: videoId },
    })
    return NextResponse.json({ liked: true }, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}
