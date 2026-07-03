"use client"

import { useEffect, useState } from "react"
import VideoCard from "./videocard"
import axiosInstance from "@/lib/axiosinstance"

export default function Videogrid() {
  const [videos, setVideos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchVideos() {
      try {
        const res = await axiosInstance.get("/video/getall")
        const list = Array.isArray(res.data) ? res.data : []
        setVideos(list.filter((v: any) => !!v?._id))
      } catch (err: any) {
        setError(err?.response?.data?.error || "Failed to load videos")
        setVideos([])
      } finally {
        setLoading(false)
      }
    }
    fetchVideos()
  }, [])

  if (loading) {
    return <p className="p-4">Loading videos...</p>
  }

  if (error) {
    return <p className="p-4 text-red-600">{error}</p>
  }

  if (videos.length === 0) {
    return <p className="p-4">No videos yet. Upload one to get started.</p>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {videos.map((video: any) => (
        <VideoCard key={video._id} video={video} />
      ))}
    </div>
  )
}
