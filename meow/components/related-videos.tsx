import Link from "next/link"
import { videos as mockVideos } from "@/constants/videos"

export default function RelatedVideos({ currentId, videos = mockVideos }: { currentId?: string, videos?: any[] }) {
  const related = videos.filter((v) => v._id !== currentId)

  return (
    <div className="space-y-2">
      {related.map((video) => {
        const thumbnail = video?.thumbnail
        const filepath = video?.filepath
        return (
          <Link
            key={video._id}
            href={`/watch?v=${video._id}`}
            className="flex gap-2 group"
          >
            <div className="relative w-40 aspect-video bg-gray-100 rounded overflow-hidden flex-shrink-0">
              {thumbnail ? (
                <img
                  src={thumbnail}
                  alt={video.videotitle}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              ) : filepath ? (
                <video
                  src={`/${filepath}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  muted
                  preload="metadata"
                />
              ) : null}
              <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded">
                {video.duration || "10:24"}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-sm line-clamp-2 group-hover:text-blue-600">
                {video.videotitle}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">{video.videochanel}</p>
              <p className="text-xs text-muted-foreground">
                {video.views} views
              </p>
            </div>
          </Link>
        )
      })}
    </div>
  )
}
