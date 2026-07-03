import ChannelHeader from "@/components/channel-header"
import ChannelTabs from "@/components/channel-tabs"
import ChannelVideos from "@/components/channel-videos"
import VideoUploader from "@/components/video-uploader"

export default function ChannelPage() {
  return (
    <div className="flex-1 min-h-screen bg-white">
      <div className="max-w-full mx-auto">
        <ChannelHeader />
        <ChannelTabs />
        <div className="px-4 pb-8">
          <VideoUploader />
        </div>
        <div className="px-4 pb-8">
          <ChannelVideos />
        </div>
      </div>
    </div>
  )
}
