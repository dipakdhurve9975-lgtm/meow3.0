"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { MoreVertical, X, ThumbsUp, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import axiosInstance from "@/lib/axiosinstance"
import { useUser } from "@/lib/AuthContext"

export default function LikedPage() {
  const { user } = useUser()
  const [likedItems, setLikedItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadLiked() {
      if (!user?._id) {
        setLikedItems([])
        setLoading(false)
        return
      }
      try {
        const res = await axiosInstance.get(`/like/${user._id}`)
        setLikedItems(res.data || [])
      } catch (error) {
        setLikedItems([])
      } finally {
        setLoading(false)
      }
    }
    loadLiked()
  }, [user?._id])

  const handleUnlike = async (likeId: string, videoId: string) => {
    if (!user?._id) return
    try {
      await axiosInstance.post(`/like/${videoId}`, {
        userId: user._id,
        firebaseUid: user.firebaseUid,
        email: user.email,
        videoId,
      })
      setLikedItems((prev) => prev.filter((item) => item._id !== likeId))
    } catch (error) {
    }
  }

  if (loading) {
    return (
      <main className="flex-1 p-6">
        <div className="max-w-4xl">
          <h1 className="text-2xl font-bold mb-6">Liked videos</h1>
          <p>Loading liked videos...</p>
        </div>
      </main>
    )
  }

  if (!user) {
    return (
      <main className="flex-1 p-6">
        <div className="max-w-4xl text-center py-12">
          <ThumbsUp className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Enjoy your favourite videos</h2>
          <p className="text-gray-600">Sign in to see videos you have liked.</p>
        </div>
      </main>
    )
  }

  const visible = likedItems.filter((item) => item?.videoid)

  return (
    <main className="flex-1 p-6">
      <div className="max-w-4xl">
        <h1 className="text-2xl font-bold mb-6">Liked videos</h1>

        {visible.length === 0 ? (
          <div className="text-center py-12">
            <ThumbsUp className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h2 className="text-xl font-semibold mb-2">No liked videos yet</h2>
            <p className="text-gray-600">
              Videos you like will show up here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600">{visible.length} videos</p>
              <Button className="flex items-center gap-2">
                <Play className="w-4 h-4" />
                Play all
              </Button>
            </div>
            <div className="space-y-4">
              {visible.map((item) => {
                const v = item.videoid
                const isDbVideo = !!v?.filepath
                return (
                  <div key={item._id} className="flex gap-4 group">
                    <Link href={`/watch?v=${v._id}`} className="flex-shrink-0">
                      <div className="relative w-40 aspect-video bg-gray-100 rounded overflow-hidden">
                        {isDbVideo ? (
                          <video
                            src={`/${v.filepath}`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                            muted
                            preload="metadata"
                          />
                        ) : (
                          <img
                            src={v.thumbnail}
                            alt={v.videotitle}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                        )}
                      </div>
                    </Link>
                    <div className="flex-1 min-w-0">
                      <Link href={`/watch?v=${v._id}`}>
                        <h3 className="font-medium text-sm line-clamp-2 group-hover:text-blue-600 mb-1">
                          {v.videotitle}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-600">{v.videochanel}</p>
                      <p className="text-sm text-gray-600">{v.views} views</p>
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
                        <DropdownMenuItem
                          onClick={() => handleUnlike(item._id, v._id)}
                        >
                          <X className="w-4 h-4 mr-2" />
                          Remove from liked videos
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
