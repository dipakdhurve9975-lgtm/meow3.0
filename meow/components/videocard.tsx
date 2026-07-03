"use client"

import Link from "next/link"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function VideoCard({ video }: any) {
  const id = video?._id
  if (!id) return null

  const href = `/watch?v=${encodeURIComponent(String(id))}`
  const thumbnail = video?.thumbnail
  const filepath = video?.filepath

  return (
    <Link href={href} className="group">
      <div className="space-y-3">
        <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-100">
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={video?.videotitle}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-200"
            />
          ) : filepath ? (
            <video
              src={`/${filepath}`}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-200"
              muted
              preload="metadata"
            />
          ) : null}
          <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1 rounded">
            {video?.duration || "10:24"}
          </div>
        </div>
        <div className="flex gap-3">
          <Avatar className="w-9 h-9 flex-shrink-0">
            <AvatarFallback>{video?.videochanel?.[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-sm line-clamp-2 group-hover:text-blue-600">
              {video?.videotitle}
            </h3>
            <p className="text-sm text-gray-600 mt-1">{video?.videochanel}</p>
            <p className="text-sm text-gray-600">
              {video?.views} views &bull; {video?.timeAgo || "just now"}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}
