import mongoose from "mongoose"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function loadEnvLocal() {
  const p = path.join(__dirname, ".env.local")
  if (!fs.existsSync(p)) return
  const raw = fs.readFileSync(p, "utf8")
  for (const line of raw.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i)
    if (!m) continue
    let val = m[2]
    if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1)
    if (!process.env[m[1]]) process.env[m[1]] = val
  }
}

loadEnvLocal()

const MONGODB_URI = process.env.MONGODB_URI || process.env.DB_URL
if (!MONGODB_URI) {
  console.error("MONGODB_URI is missing from .env.local")
  process.exit(1)
}

const videoSchema = new mongoose.Schema(
  {
    videotitle: { type: String, required: true },
    filename: { type: String, required: true },
    filetype: { type: String, required: true },
    filepath: { type: String, required: true },
    filesize: { type: String, required: true },
    videochanel: { type: String, required: true },
    thumbnail: { type: String },
    description: { type: String },
    duration: { type: String },
    Like: { type: Number, default: 0 },
    Dislike: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "user" }],
    dislikes: [{ type: mongoose.Schema.Types.ObjectId, ref: "user" }],
    uploader: { type: String },
  },
  { timestamps: true }
)

const Video =
  mongoose.models.videofiles || mongoose.model("videofiles", videoSchema)

const SAMPLE_VIDEOS = [
  {
    _id: new mongoose.Types.ObjectId("000000000000000000000001"),
    videotitle: "Cooking Tutorial: Perfect Pasta from Scratch",
    videochanel: "Chef's Kitchen",
    thumbnail: "/cooking thumbnail.png",
    description:
      "Learn how to make perfect pasta from scratch with this step-by-step tutorial. From choosing the right flour to kneading the dough.",
    duration: "10:24",
    views: 23000,
    uploader: "chefs-kitchen",
  },
  {
    _id: new mongoose.Types.ObjectId("000000000000000000000002"),
    videotitle: "Amazing Nature Documentary: The Living Planet",
    videochanel: "Nature Channel",
    thumbnail: "/enviroment thumbnai.png",
    description:
      "Experience the beauty of nature in this stunning documentary. From lush forests to vast oceans, witness the incredible diversity of life.",
    duration: "12:08",
    views: 45000,
    uploader: "nature-channel",
  },
  {
    _id: new mongoose.Types.ObjectId("000000000000000000000003"),
    videotitle: "Morning Motivation: Build Better Habits",
    videochanel: "Mindset Daily",
    thumbnail: "/motivation thumnail.png",
    description:
      "A short motivational video to kickstart your day and help you build habits that stick.",
    duration: "6:12",
    views: 54300,
    uploader: "mindset-daily",
  },
  {
    _id: new mongoose.Types.ObjectId("000000000000000000000004"),
    videotitle: "City Travel Guide: Hidden Places to Visit",
    videochanel: "Travel Now",
    thumbnail: "/travel thumnail.png",
    description:
      "Explore quiet streets, local food spots, and hidden corners that make a city trip feel personal.",
    duration: "18:02",
    views: 91200,
    uploader: "travel-now",
  },
  {
    _id: new mongoose.Types.ObjectId("000000000000000000000005"),
    videotitle: "Latest Tech News and Gadget Roundup",
    videochanel: "Tech Daily",
    thumbnail: "/meowlogo.jpg",
    description:
      "A weekly roundup of new gadgets, software updates, and practical tech news.",
    duration: "8:45",
    views: 76500,
    uploader: "tech-daily",
  },
  {
    _id: new mongoose.Types.ObjectId("000000000000000000000006"),
    videotitle: "Gaming Highlights: Epic Wins Compilation",
    videochanel: "Game Station",
    thumbnail: "/ytprofile.png",
    description:
      "A fast-paced compilation of clutch plays, close calls, and memorable wins from recent gaming sessions.",
    duration: "9:30",
    views: 128000,
    uploader: "game-station",
  },
]

const DEFAULT_VIDEO_FILEPATH = "ytvideo.mp4"
const DEFAULT_VIDEO_FILE = path.join(__dirname, "public", DEFAULT_VIDEO_FILEPATH)
const filesize = fs.existsSync(DEFAULT_VIDEO_FILE)
  ? String(fs.statSync(DEFAULT_VIDEO_FILE).size)
  : "1907787"

const docs = SAMPLE_VIDEOS.map((v) => ({
  ...v,
  filename: "ytvideo.mp4",
  filepath: DEFAULT_VIDEO_FILEPATH,
  filetype: "video/mp4",
  filesize,
}))

async function main() {
  console.log("Connecting to MongoDB...")
  await mongoose.connect(MONGODB_URI, { bufferCommands: false })
  console.log("Connected.")

  const before = await Video.countDocuments({})
  console.log(`videofiles count before: ${before}`)

  console.log("Clearing videofiles collection...")
  await Video.deleteMany({})

  console.log("Inserting 6 sample videos...")
  const inserted = await Video.insertMany(docs)
  console.log(`Inserted ${inserted.length} documents:`)
  for (const d of inserted) {
    console.log(`  ${d._id}  ${d.videotitle}`)
  }

  await mongoose.disconnect()
  console.log("Done.")
}

main().catch(async (err) => {
  console.error("Seed failed:", err)
  try {
    await mongoose.disconnect()
  } catch {}
  process.exit(1)
})
