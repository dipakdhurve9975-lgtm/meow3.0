import { NextResponse } from "next/server"
import dbConnect from "@/lib/db"
import video from "@/Modals/video.js"

export async function GET() {
  try {
    await dbConnect()
    const files = await video.find()
    return NextResponse.json(files, { status: 200 })
  } catch (error) {
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}
