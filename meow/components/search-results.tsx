"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { videos } from "@/constants/videos"

export default function SearchResults() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""

  if (!query.trim()) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">
          Enter a search term to find videos and channels.
        </p>
      </div>
    )
  }

  const filtered = videos.filter(
    (vid) =>
      vid.videotitle.toLowerCase().includes(query.toLowerCase()) ||
      vid.videochanel.toLowerCase().includes(query.toLowerCase())
  )

  if (filtered.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold mb-2">No results found</h2>
        <p className="text-gray-600">
          Try different keywords or remove search filters
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {filtered.map((video) => (
          <div key={video._id} className="flex gap-4 group">
            <Link href={`/watch?v=${video._id}`} className="flex-shrink-0">
              <div className="relative w-80 aspect-video bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.videotitle}
                  className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-200"
                />
                <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1 rounded">
                  {video.duration}
                </div>
              </div>
            </Link>

            <div className="flex-1 min-w-0 py-1">
              <Link href={`/watch?v=${video._id}`}>
                <h3 className="font-medium text-lg line-clamp-2 group-hover:text-blue-600 mb-2">
                  {video.videotitle}
                </h3>
              </Link>

              <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                <span>{video.views} views</span>
                <span>&bull;</span>
                <span>{video.timeAgo}</span>
              </div>

              <Link
                href="/channel"
                className="flex items-center gap-2 mb-2 hover:text-blue-600"
              >
                <Avatar className="w-6 h-6">
                  <AvatarFallback className="text-xs">
                    {video.videochanel[0]}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm text-gray-600">
                  {video.videochanel}
                </span>
              </Link>

              <p className="text-sm text-gray-700 line-clamp-2">
                {video.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center py-8">
        <p className="text-gray-600">
          Showing {filtered.length} results for &quot;{query}&quot;
        </p>
      </div>
    </div>
  )
}
