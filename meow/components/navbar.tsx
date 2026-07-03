"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Menu,
  Search,
  Mic,
  Video,
  Bell,
  User as UserIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import CreateChannelDialog from "@/components/create-channel-dialog"
import { useUser } from "@/lib/AuthContext"
import axiosInstance from "@/lib/axiosinstance"

const FALLBACK_AVATAR = "https://github.com/shadcn.png"

export default function Navbar({
  onMenuClick,
}: {
  onMenuClick: () => void
}) {
  const [searchQuery, setSearchQuery] = useState("")
  const [createChannelOpen, setCreateChannelOpen] = useState(false)
  const [hasChannel, setHasChannel] = useState(false)
  const { user, logout, handlegooglesignin } = useUser()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const handleChannelCreated = async () => {
    try {
      if (user?._id) {
        await axiosInstance.patch(`/user/update/${user._id}`, {
          channelname: searchQuery || "My Channel",
          description: "",
        })
      }
    } catch (e) {
    }
    setHasChannel(true)
    setCreateChannelOpen(false)
  }

  const avatarSrc =
    user?.image ||
    user?.photoURL ||
    FALLBACK_AVATAR

  const avatarInitial =
    (user?.name?.[0] || user?.channelname?.[0] || user?.email?.[0] || "U").toUpperCase()

  return (
    <>
      <header className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-border bg-background px-4">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Menu"
            onClick={onMenuClick}
          >
            <Menu className="w-6 h-6" />
          </Button>
          <Link href="/" className="flex items-center gap-1">
            <img
              src="/meowlogo.jpg"
              alt="Meow"
              width={24}
              height={24}
              className="object-contain"
            />
            <span className="text-xl font-bold tracking-tight">Meow</span>
          </Link>
        </div>

        <form
          onSubmit={handleSearch}
          className="hidden md:flex items-center gap-2 flex-1 max-w-[600px] mx-auto"
        >
          <div className="flex flex-1">
            <Input
              type="search"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rounded-l-full border-r-0 focus-visible:ring-0"
            />
            <Button
              type="submit"
              className="rounded-r-full px-6 bg-muted hover:bg-muted/80 text-muted-foreground border border-l-0"
            >
              <Search className="w-5 h-5" />
            </Button>
          </div>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Mic className="w-5 h-5" />
          </Button>
        </form>

        <div className="flex items-center gap-2">
          {mounted && user ? (
            <>
              <Button variant="ghost" size="icon" aria-label="Upload" asChild>
                <Link href="/channel">
                  <Video className="w-6 h-6" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" aria-label="Notifications">
                <Bell className="w-6 h-6" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src={avatarSrc}
                        alt={user?.name || "User"}
                        referrerPolicy="no-referrer"
                      />
                      <AvatarFallback>{avatarInitial}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="flex items-center gap-3 px-2 py-2">
                    <Avatar className="h-10 w-10">
                      <AvatarImage
                        src={avatarSrc}
                        alt={user?.name || "User"}
                        referrerPolicy="no-referrer"
                      />
                      <AvatarFallback>{avatarInitial}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {user?.name || user?.channelname || "User"}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {user?.email}
                      </p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  {user?.channelname || hasChannel ? (
                    <DropdownMenuItem asChild>
                      <Link href="/channel">Your channel</Link>
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem onSelect={() => setCreateChannelOpen(true)}>
                      Create Channel
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem asChild>
                    <Link href="/history">History</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/liked">Liked videos</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/watch-later">Watch later</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>Sign out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <Button onClick={handlegooglesignin} className="flex items-center gap-2">
              <UserIcon className="w-4 h-4" />
              Sign in
            </Button>
          )}
        </div>
      </header>
      <CreateChannelDialog
        open={createChannelOpen}
        onOpenChange={setCreateChannelOpen}
        onChannelCreated={handleChannelCreated}
      />
    </>
  )
}
