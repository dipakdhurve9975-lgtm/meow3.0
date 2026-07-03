"use client"

import { ChangeEvent, useRef, useState } from "react"
import { Check, FileVideo, Upload, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import axiosInstance from "@/lib/axiosinstance"

export default function VideoUploader({ channelId = "123", channelName = "My Channel" }: any) {
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [videoTitle, setVideoTitle] = useState("")
  const [isUploading, setIsUploading] = useState(false)
  const [uploadComplete, setUploadComplete] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (file) {
      setVideoFile(file)
      setUploadComplete(false)
      if (!videoTitle) {
        setVideoTitle(file.name)
      }
    }
  }

  function resetForm() {
    setVideoFile(null)
    setVideoTitle("")
    setUploadComplete(false)
    setIsUploading(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  async function handleUpload() {
    if (!videoFile || !videoTitle.trim()) return
    const formdata = new FormData()
    formdata.append("file", videoFile)
    formdata.append("videotitle", videoTitle)
    formdata.append("videochanel", channelName)
    formdata.append("uploader", channelId)
    try {
      setIsUploading(true)
      await axiosInstance.post("/video/upload", formdata, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      setUploadComplete(true)
    } catch (error) {
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="bg-gray-50 rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Upload a video</h2>
      <div className="space-y-4">
        {!videoFile ? (
          <div
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:bg-gray-100 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-12 h-12 mx-auto text-gray-400 mb-2" />
            <p className="text-lg font-medium">
              Drag and drop video files to upload
            </p>
            <p className="text-sm text-gray-500 mt-1">
              or click to select files
            </p>
            <p className="text-xs text-gray-400 mt-4">
              MP4, WebM, MOV or AVI {"\u2022"} Up to 100MB
            </p>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="video/*"
              onChange={handleFileChange}
            />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
              <div className="bg-blue-100 p-2 rounded-md">
                <FileVideo className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{videoFile.name}</p>
                <p className="text-sm text-gray-500">
                  {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
              {!uploadComplete && !isUploading && (
                <Button variant="ghost" size="icon" onClick={resetForm}>
                  <X className="w-5 h-5" />
                </Button>
              )}
              {uploadComplete && (
                <div className="bg-green-100 p-1 rounded-full">
                  <Check className="w-5 h-5 text-green-600" />
                </div>
              )}
            </div>
            <div className="space-y-3">
              <div>
                <Label htmlFor="title">Title (required)</Label>
                <Input
                  id="title"
                  value={videoTitle}
                  onChange={(event) => setVideoTitle(event.target.value)}
                  placeholder="Add a title that describes your video"
                  disabled={uploadComplete || isUploading}
                  className="mt-1"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              {!uploadComplete && (
                <>
                  <Button onClick={resetForm} disabled={isUploading}>Cancel</Button>
                  <Button
                    onClick={handleUpload}
                    disabled={isUploading || !videoTitle.trim()}
                  >
                    {isUploading ? "Uploading..." : "Upload"}
                  </Button>
                </>
              )}
              {uploadComplete && (
                <Button onClick={resetForm}>Upload Another</Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
