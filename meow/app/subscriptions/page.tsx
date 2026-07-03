import Videogrid from "@/components/videogrid"

export default function SubscriptionsPage() {
  return (
    <div className="flex-1 p-4">
      <div className="max-w-7xl">
        <h1 className="text-2xl font-bold mb-6">Subscriptions</h1>
        <p className="text-sm text-gray-600 mb-6">Latest from your subscribed channels</p>
        <Videogrid />
      </div>
    </div>
  )
}
