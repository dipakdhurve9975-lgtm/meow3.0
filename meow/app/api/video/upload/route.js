import { NextResponse } from "next/server"
import dbConnect from "@/lib/db"
import video from "@/Modals/video.js"
import { writeFile, mkdir } from "fs/promises"
import path from "path"

export async function POST(request) {
  try {
    await dbConnect()
    const formData = await request.formData()
    const file = formData.get("file")
    const videotitle = formData.get("videotitle")
    const videochanel = formData.get("videochanel")
    const uploader = formData.get("uploader")

    if (!file) {
      return NextResponse.json({ error: "plz upload a mp4 video file only" }, { status: 404 })
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const uploadDir = path.join(process.cwd(), "public", "uploads")

    await mkdir(uploadDir, { recursive: true })

    const uniqueFilename = `${new Date().toISOString().replace(/:/g, "-")}-${file.name}`
    const filePath = path.join(uploadDir, uniqueFilename)

    await writeFile(filePath, buffer)

    const filepath = `uploads/${uniqueFilename}`
    const newVideo = new video({
      videotitle,
      filename: file.name,
      filepath,
      filetype: file.type,
      filesize: String(file.size),
      videochanel,
      uploader,
    })

    await newVideo.save()

    return NextResponse.json("file uploaded successfully", { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 })
  }
}
