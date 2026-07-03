import CategoryTabs from "@/components/category-tabs"
import Videogrid from "@/components/videogrid"

export default function Home() {
  return (
    <div className="p-4">
      <CategoryTabs />
      <Videogrid />
    </div>
  )
}
