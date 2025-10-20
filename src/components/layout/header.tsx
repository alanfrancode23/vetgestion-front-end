"use client"

import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function Header({ title = "Dashboard", onMenuClick }: { title?: string; onMenuClick?: () => void }) {
  return (
    <header className="h-14 flex items-center gap-2 border-b bg-white px-3">
      <Button variant="ghost" size="icon" className="md:hidden" onClick={onMenuClick} aria-label="Open menu">
        <Menu className="h-5 w-5" />
      </Button>
      <h1 className="font-semibold text-sm sm:text-base">{title}</h1>
      <div className="ml-auto flex items-center gap-2">
        <Input placeholder="Search..." className="h-9 w-40 md:w-64" />
      </div>
    </header>
  )
}
