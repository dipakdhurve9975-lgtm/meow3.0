import Link from "next/link"

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-24">
      <div className="flex flex-col items-center gap-6 text-center max-w-md">
        <p className="text-7xl font-bold text-zinc-200 dark:text-zinc-800">404</p>
        <h1 className="text-xl font-semibold">This page isn&apos;t available. Sorry about that.</h1>
        <p className="text-sm text-muted-foreground">
          Try searching for something else, or head back to the home page.
        </p>
        <Link
          href="/"
          className="inline-flex h-9 items-center justify-center rounded-full bg-foreground px-5 text-sm font-medium text-background hover:opacity-90 transition-opacity"
        >
          Go home
        </Link>
      </div>
    </div>
  )
}
