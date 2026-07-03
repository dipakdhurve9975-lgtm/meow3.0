"use client"

import Link from "next/link"
import { MoreVertical, Play, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type LibraryVideo = {
  _id: string
  videotitle: string
  videochanel: string
  views: string
  timeAgo: string
  thumbnail: string
}

export default function LibraryVideoList({
  videos,
  showPlayAll,
  actionLabel,
  activityLabel,
}: {
  videos: LibraryVideo[]
  showPlayAll?: boolean
  actionLabel: string
  activityLabel: string
}) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-600">{videos.length} videos</p>
        {showPlayAll && (
          <Button className="flex items-center gap-2">
            <Play className="w-4 h-4" />
            Play all
          </Button>
        )}
      </div>

      <div className="space-y-4">
        {videos.map((video) => (
          <div key={video._id} className="flex gap-4 group">
            <Link href={`/watch?v=${video._id}`} className="flex-shrink-0">
              <div className="relative w-40 aspect-video bg-gray-100 rounded overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.videotitle}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>
            </Link>

            <div className="flex-1 min-w-0">
              <Link href={`/watch?v=${video._id}`}>
                <h3 className="font-medium text-sm line-clamp-2 group-hover:text-blue-600 mb-1">
                  {video.videotitle}
                </h3>
              </Link>
              <p className="text-sm text-gray-600">{video.videochanel}</p>
              <p className="text-sm text-gray-600">
                {video.views} views {"\u2022"} {video.timeAgo}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {activityLabel} {video.timeAgo}
              </p>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="opacity-0 group-hover:opacity-100"
                >
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <X className="w-4 h-4 mr-2" />
                  {actionLabel}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ))}
      </div>
    </div>
  )
}
