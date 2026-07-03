"use client"

export default function VideoPlayer({ videoSrc }: { videoSrc: string }) {
  return (
    <div className="aspect-video bg-black rounded-lg overflow-hidden">
      <video className="w-full h-full" controls src={videoSrc} />
    </div>
  )
}
