"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useUser } from "@/lib/AuthContext"

const FALLBACK_AVATAR = "https://github.com/shadcn.png"

export default function ChannelHeader() {
  const { user } = useUser()

  const avatarSrc = user?.image || user?.photoURL || FALLBACK_AVATAR
  const initial = (user?.name?.[0] || user?.channelname?.[0] || "M").toUpperCase()

  return (
    <div className="w-full">
      <div className="relative h-32 md:h-48 lg:h-64 bg-gradient-to-r from-blue-400 to-purple-500 overflow-hidden" />

      <div className="px-4 py-6">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <Avatar className="w-20 h-20 md:w-32 md:h-32">
            <AvatarImage
              src={avatarSrc}
              alt={user?.name || "User"}
              referrerPolicy="no-referrer"
            />
            <AvatarFallback className="text-2xl">{initial}</AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-2">
            <h1 className="text-2xl md:text-4xl font-bold">
              {user?.channelname || user?.name || "Meow"}
            </h1>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <span>
                {user?.email ? `@${user.email.split("@")[0]}` : "@meow"}
              </span>
            </div>
            <p className="text-sm text-gray-700 max-w-2xl">
              {user?.description ||
                "Videos, playlists, and uploads from the Meow channel."}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
