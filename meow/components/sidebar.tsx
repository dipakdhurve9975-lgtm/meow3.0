"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home,
  Compass,
  PlaySquare,
  History,
  ThumbsUp,
  Clock,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const sidebarLinks: (
  | { icon: typeof Home; label: string; href: string }
  | { label: "divider" }
)[] = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Compass, label: "Explore", href: "/explore" },
  { icon: PlaySquare, label: "Subscriptions", href: "/subscriptions" },
  { label: "divider" },
  { icon: History, label: "History", href: "/history" },
  { icon: ThumbsUp, label: "Liked videos", href: "/liked" },
  { icon: Clock, label: "Watch later", href: "/watch-later" },
  { label: "divider" },
  { icon: User, label: "Your channel", href: "/channel" },
]

export default function Sidebar({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const pathname = usePathname()

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          "shrink-0 border-r border-border bg-background transition-all duration-200 overflow-hidden",
          "md:relative md:z-auto",
          open
            ? "fixed top-14 left-0 bottom-0 z-50 w-64 md:relative md:top-auto md:left-auto md:bottom-auto md:w-64"
            : "w-0"
        )}
      >
        <div className="w-64 p-2">
          <nav className="space-y-1">
            {sidebarLinks.map((link, i) =>
              "href" in link ? (
                <Link key={link.label} href={link.href}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start",
                      pathname === link.href &&
                        "bg-muted font-semibold"
                    )}
                  >
                    <link.icon className="w-5 h-5 mr-3" />
                    {link.label}
                  </Button>
                </Link>
              ) : (
                <div key={i} className="border-t pt-2 mt-2" />
              )
            )}
          </nav>
        </div>
      </aside>
    </>
  )
}
