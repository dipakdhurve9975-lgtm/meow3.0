import { Suspense } from "react"
import SearchResults from "@/components/search-results"

export default function SearchPage() {
  return (
    <div className="flex-1 p-4">
      <div className="max-w-6xl">
        <Suspense fallback={<div>Loading search results...</div>}>
          <SearchResults />
        </Suspense>
      </div>
    </div>
  )
}
