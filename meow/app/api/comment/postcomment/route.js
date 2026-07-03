import { NextResponse } from "next/server"
import mongoose from "mongoose"
import dbConnect from "@/lib/db"
import comment from "@/Modals/comment.js"
import { resolveUserFromBody } from "@/lib/user-identity.js"

export async function POST(req) {
  try {
    await dbConnect()
    const body = await req.json()
    const userRecord = await resolveUserFromBody(body)
    if (!userRecord) {
      return NextResponse.json({ error: "User unavailable" }, { status: 401 })
    }
    const videoid = body.videoid || body.videoId
    if (!mongoose.Types.ObjectId.isValid(videoid)) {
      return NextResponse.json({ error: "Invalid video id" }, { status: 400 })
    }
    const commentbody = body.commentbody
    const usercommented = body.usercommented || userRecord.name || userRecord.channelname || "Anonymous"

    const newComment = await comment.create({
      videoid,
      userid: userRecord._id,
      commentbody,
      usercommented,
    })

    return NextResponse.json({ comment: true, result: newComment }, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}
