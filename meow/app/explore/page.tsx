import CategoryTabs from "@/components/category-tabs"
import Videogrid from "@/components/videogrid"

export default function ExplorePage() {
  return (
    <div className="flex-1 p-4">
      <div className="max-w-7xl">
        <h1 className="text-2xl font-bold mb-6">Explore</h1>
        <CategoryTabs />
        <Videogrid />
      </div>
    </div>
  )
}
