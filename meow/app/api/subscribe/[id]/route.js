import { NextResponse } from "next/server"
import dbConnect from "@/lib/db"
import users from "@/Modals/Auth.js"
import { resolveUser, resolveUserFromBody, resolveUserFromRequest } from "@/lib/user-identity"

export async function GET(request, { params }) {
  try {
    await dbConnect()
    const { id } = await params
    const channel = await resolveUser(id)
    const user = await resolveUserFromRequest(request)
    if (!channel) {
      return NextResponse.json({ subscribed: false, subscribers: 0 }, { status: 200 })
    }
    const subscribed = !!user && channel.subscribers.some(
      (subscriber) => String(subscriber) === String(user._id)
    )
    return NextResponse.json(
      { subscribed, subscribers: channel.subscribers.length },
      { status: 200 }
    )
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}

export async function POST(request, { params }) {
  try {
    await dbConnect()
    const body = await request.json()
    const { id } = await params
    const user = await resolveUserFromBody(body)
    const channel = await resolveUser(body.channelId || body.channelid || id)

    if (!user) {
      return NextResponse.json({ error: "User unavailable" }, { status: 401 })
    }
    if (!channel) {
      return NextResponse.json({ error: "Channel unavailable" }, { status: 404 })
    }
    if (String(user._id) === String(channel._id)) {
      return NextResponse.json({ subscribed: false }, { status: 200 })
    }

    const subscribed = channel.subscribers.some(
      (subscriber) => String(subscriber) === String(user._id)
    )

    if (subscribed) {
      await users.findByIdAndUpdate(user._id, {
        $pull: { subscribedChannels: channel._id },
      })
      await users.findByIdAndUpdate(channel._id, {
        $pull: { subscribers: user._id },
      })
      return NextResponse.json({ subscribed: false }, { status: 200 })
    }

    await users.findByIdAndUpdate(user._id, {
      $addToSet: { subscribedChannels: channel._id },
    })
    await users.findByIdAndUpdate(channel._id, {
      $addToSet: { subscribers: user._id },
    })
    return NextResponse.json({ subscribed: true }, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}
