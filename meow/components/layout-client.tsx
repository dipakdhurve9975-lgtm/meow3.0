"use client"

import { useState, type ReactNode } from "react"
import Navbar from "@/components/navbar"
import Sidebar from "@/components/sidebar"
import { UserProvider } from "@/lib/AuthContext"

export default function LayoutClient({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <UserProvider>
      <Navbar
        onMenuClick={() => setSidebarOpen((prev) => !prev)}
      />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </UserProvider>
  )
}
