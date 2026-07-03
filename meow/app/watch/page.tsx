"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import VideoPlayer from "@/components/videoplayer"
import VideoInfo from "@/components/video-info"
import Comments from "@/components/comments"
import RelatedVideos from "@/components/related-videos"
import axiosInstance from "@/lib/axiosinstance"

function WatchContent() {
  const searchParams = useSearchParams()
  const videoId = searchParams.get("v")
  const [video, setVideo] = useState<any>(null)
  const [allVideos, setAllVideos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchVideo() {
      if (!videoId) {
        setError("No video id provided")
        setLoading(false)
        return
      }
      setLoading(true)
      setError(null)
      try {
        const allRes = await axiosInstance.get(`/video/getall`)
        const list = Array.isArray(allRes.data) ? allRes.data : []
        setAllVideos(list)

        let doc: any = null
        try {
          const oneRes = await axiosInstance.get(`/video/getone/${videoId}`)
          doc = oneRes.data
        } catch (oneErr: any) {
          if (oneErr?.response?.status !== 404) throw oneErr
          doc = list.find((v: any) => String(v?._id) === String(videoId)) || null
        }

        if (!doc) {
          setError("Video not found")
          setVideo(null)
        } else {
          setVideo(doc)
        }
      } catch (err: any) {
        setError(err?.response?.data?.error || "Failed to load video")
        setVideo(null)
        setAllVideos([])
      } finally {
        setLoading(false)
      }
    }
    fetchVideo()
  }, [videoId])

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-4">
        <p>Loading...</p>
      </div>
    )
  }

  if (error || !video) {
    return (
      <div className="max-w-7xl mx-auto p-4">
        <p>{error || "Video not found"}</p>
      </div>
    )
  }

  const videoSrc = video.filepath ? `/${video.filepath}` : ""

  return (
    <div className="max-w-7xl mx-auto p-4">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <VideoPlayer videoSrc={videoSrc} />
          <VideoInfo video={video} />
          <Comments videoId={video._id} />
        </div>
        <div className="space-y-4">
          <RelatedVideos currentId={video._id} videos={allVideos} />
        </div>
      </div>
    </div>
  )
}

export default function WatchPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto p-4">Loading...</div>}>
      <WatchContent />
    </Suspense>
  )
}
