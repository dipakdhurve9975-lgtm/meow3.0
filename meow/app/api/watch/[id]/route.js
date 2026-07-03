import { NextResponse } from "next/server"
import mongoose from "mongoose"
import dbConnect from "@/lib/db"
import watchlater from "@/Modals/watchlater.js"
import users from "@/Modals/Auth.js"
import { resolveUser, resolveUserFromBody } from "@/lib/user-identity.js"

export async function GET(request, { params }) {
  try {
    await dbConnect()
    const { id: userId } = await params
    const userRecord = await resolveUser(userId)
    if (!userRecord) {
      console.log("[watch GET]", { incomingId: userId, resolved: null, count: 0 })
      return NextResponse.json([], { status: 200 })
    }
    const watchlatervideos = await watchlater
      .find({ viewer: userRecord._id })
      .populate({ path: "videoid", model: "videofiles" })
      .sort({ createdAt: -1 })
      .exec()
    console.log("[watch GET]", {
      incomingId: userId,
      resolved: String(userRecord._id),
      count: watchlatervideos.length,
    })
    return NextResponse.json(watchlatervideos, { status: 200 })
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

    const existing = await watchlater.findOne({ viewer: userRecord._id, videoid: videoId })

    if (existing) {
      await watchlater.findByIdAndDelete(existing._id)
      await users.findByIdAndUpdate(userRecord._id, {
        $pull: { watchLater: videoId },
      })
      return NextResponse.json({ watchlater: false }, { status: 200 })
    }

    await watchlater.create({ viewer: userRecord._id, videoid: videoId })
    await users.findByIdAndUpdate(userRecord._id, {
      $addToSet: { watchLater: videoId },
    })
    return NextResponse.json({ watchlater: true }, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}
