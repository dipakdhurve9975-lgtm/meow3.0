"use client"

import { useEffect, useMemo, useState } from "react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Clock,
  Download,
  MoreHorizontal,
  Share,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react"
import { useUser } from "@/lib/AuthContext"
import axiosInstance from "@/lib/axiosinstance"

export default function VideoInfo({ video }: any) {
  const [likes, setLikes] = useState(video?.Like || 0)
  const [dislikes, setDislikes] = useState(video?.Dislike || 0)
  const [isLiked, setIsLiked] = useState(false)
  const [isDisliked, setIsDisliked] = useState(false)
  const [showFullDescription, setShowFullDescription] = useState(false)
  const [isWatchLater, setIsWatchLater] = useState(false)
  const [isSubscribed, setIsSubscribed] = useState(false)
  const { user } = useUser()

  const userPayload = useMemo(
    () => ({
      userId: user?._id,
      firebaseUid: user?.firebaseUid,
      email: user?.email,
    }),
    [user?._id, user?.firebaseUid, user?.email]
  )

  const isValidVideoId =
    !!video?._id && /^[0-9a-fA-F]{24}$/.test(String(video._id))

  useEffect(() => {
    setLikes(video?.Like || 0)
    setDislikes(video?.Dislike || 0)
    setIsLiked(false)
    setIsDisliked(false)
    setIsWatchLater(false)
  }, [video])

  useEffect(() => {
    async function handleviews() {
      if (!isValidVideoId) {
        console.log("Video ID missing!")
        return
      }
      if (user?._id) {
        try {
          await axiosInstance.post(`/history/${video._id}`, {
            ...userPayload,
            videoId: video._id,
          })
        } catch (error) {
        }
      } else {
        try {
          await axiosInstance.post(`/history/views/${video._id}`)
        } catch (error) {
        }
      }
    }
    handleviews()
  }, [user?._id, video?._id, isValidVideoId])

  useEffect(() => {
    async function checkWatchLater() {
      if (!user?._id || !isValidVideoId) return
      try {
        const res = await axiosInstance.get(`/watch/${user._id}`)
        const isSaved = res.data?.some(
          (item: any) =>
            item.videoid?._id === video._id || item.videoid === video._id
        )
        setIsWatchLater(!!isSaved)
      } catch (error) {
      }
    }
    async function checkLiked() {
      if (!user?._id || !isValidVideoId) return
      try {
        const res = await axiosInstance.get(`/like/${user._id}`)
        const isLikedVideo = res.data?.some(
          (item: any) =>
            item.videoid?._id === video._id || item.videoid === video._id
        )
        setIsLiked(!!isLikedVideo)
      } catch (error) {
      }
    }
    checkWatchLater()
    checkLiked()
  }, [user?._id, video?._id, isValidVideoId])

  useEffect(() => {
    async function checkSubscribed() {
      if (!user?._id || !video?.uploader) return
      try {
        const res = await axiosInstance.get(
          `/subscribe/${video.uploader}?userId=${encodeURIComponent(user._id)}`
        )
        setIsSubscribed(!!res.data.subscribed)
      } catch (error) {
      }
    }
    checkSubscribed()
  }, [user?._id, video?.uploader])

  const handleLike = async () => {
    if (!isValidVideoId) {
      console.log("Video ID missing!")
      return
    }
    if (!user?._id) return
    try {
      const res = await axiosInstance.post(`/like/${video._id}`, {
        ...userPayload,
        videoId: video._id,
      })
      if (res.data.liked) {
        setLikes((prev: any) => prev + 1)
        setIsLiked(true)
        if (isDisliked) {
          setDislikes((prev: any) => Math.max(0, prev - 1))
          setIsDisliked(false)
        }
      } else {
        setLikes((prev: any) => Math.max(0, prev - 1))
        setIsLiked(false)
      }
    } catch (error) {
    }
  }

  const handleDislike = async () => {
    if (!isValidVideoId) {
      console.log("Video ID missing!")
      return
    }
    if (!user?._id) return
    if (isDisliked) {
      setDislikes((prev: any) => Math.max(0, prev - 1))
      setIsDisliked(false)
      return
    }
    setDislikes((prev: any) => prev + 1)
    setIsDisliked(true)
    if (isLiked) {
      try {
        await axiosInstance.post(`/like/${video._id}`, {
          ...userPayload,
          videoId: video._id,
        })
        setLikes((prev: any) => Math.max(0, prev - 1))
        setIsLiked(false)
      } catch (error) {
      }
    }
  }

  const handleWatchLater = async () => {
    if (!isValidVideoId) {
      console.log("Video ID missing!")
      return
    }
    if (!user?._id) return
    try {
      const res = await axiosInstance.post(`/watch/${video._id}`, {
        ...userPayload,
        videoId: video._id,
      })
      setIsWatchLater(!!res.data.watchlater)
    } catch (error) {
    }
  }

  const handleSubscribe = async () => {
    if (!user?._id || !video?.uploader) return
    try {
      const res = await axiosInstance.post(`/subscribe/${video.uploader}`, {
        ...userPayload,
        channelId: video.uploader,
      })
      setIsSubscribed(!!res.data.subscribed)
    } catch (error) {
    }
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">{video?.videotitle}</h1>
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Avatar className="w-10 h-10">
            <AvatarFallback>{video?.videochanel?.[0]}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-medium">{video?.videochanel}</h3>
            <p className="text-sm text-muted-foreground">1.2M subscribers</p>
          </div>
          <Button className="ml-4" onClick={handleSubscribe}>
            {isSubscribed ? "Subscribed" : "Subscribe"}
          </Button>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center bg-muted rounded-full">
            <Button
              variant="ghost"
              size="sm"
              className="rounded-l-full"
              onClick={handleLike}
              disabled={!isValidVideoId}
            >
              <ThumbsUp
                className={`w-5 h-5 mr-2 ${
                  isLiked ? "fill-black text-black" : ""
                }`}
              />
              {likes}
            </Button>
            <div className="w-px h-6 bg-border" />
            <Button
              variant="ghost"
              size="sm"
              className="rounded-r-full"
              onClick={handleDislike}
              disabled={!isValidVideoId}
            >
              <ThumbsDown
                className={`w-5 h-5 mr-2 ${
                  isDisliked ? "fill-black text-black" : ""
                }`}
              />
              {dislikes}
            </Button>
          </div>
          <Button variant="ghost" size="sm" className="bg-muted rounded-full">
            <Share className="w-5 h-5 mr-2" />
            Share
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={`bg-muted rounded-full ${
              isWatchLater ? "text-primary font-semibold" : ""
            }`}
            onClick={handleWatchLater}
            disabled={!isValidVideoId}
          >
            <Clock className="w-5 h-5 mr-2" />
            {isWatchLater ? "Saved" : "Watch Later"}
          </Button>
          <Button variant="ghost" size="sm" className="bg-muted rounded-full">
            <Download className="w-5 h-5 mr-2" />
            Download
          </Button>
          <Button variant="ghost" size="icon" className="bg-muted rounded-full">
            <MoreHorizontal className="w-5 h-5" />
          </Button>
        </div>
      </div>
      <div className="bg-muted rounded-lg p-4">
        <div className="flex gap-4 text-sm font-medium mb-2">
          <span>{video?.views} views</span>
          <span>{video?.timeAgo || "just now"}</span>
        </div>
        <div className={`text-sm ${showFullDescription ? "" : "line-clamp-3"}`}>
          <p>{video?.description || "No description available."}</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="mt-2 p-0 h-auto font-medium"
          onClick={() => setShowFullDescription(!showFullDescription)}
        >
          {showFullDescription ? "Show less" : "Show more"}
        </Button>
      </div>
    </div>
  )
}
