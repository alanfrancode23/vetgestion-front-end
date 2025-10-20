"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Building2, Server, FolderTree, Tv, Users, BadgeDollarSign, Settings } from "lucide-react"

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/tenants", label: "Tenants", icon: Building2 },
  { href: "/servers", label: "Servers", icon: Server },
  { href: "/categories", label: "Categories", icon: FolderTree },
  { href: "/channels", label: "Channels", icon: Tv },
  { href: "/users", label: "Users", icon: Users },
  { href: "/plans", label: "Plans", icon: BadgeDollarSign },
  { href: "/settings", label: "Settings", icon: Settings },
]

export default function Sidebar() {
  const pathname = usePathname()
  return (
    <aside className="hidden md:flex md:flex-col w-60 shrink-0 border-r h-full bg-white dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800">
      <div className="h-14 flex items-center px-4 border-b border-neutral-200 dark:border-neutral-800">
        <span className="font-semibold">Total Play Admin</span>
      </div>

      <nav className="flex-1 p-2 overflow-y-auto">
        <ul className="space-y-1">
          {nav.map((item) => {
            const Icon = item.icon
            const active = pathname === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-3 py-2 text-sm",
                    "hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-50",
                    active
                      ? "bg-zinc-200 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
                      : "text-neutral-700 dark:text-neutral-300",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-3 text-xs text-neutral-500 dark:text-neutral-400 border-t border-neutral-200 dark:border-neutral-800">
        {"Multi-tenant IPTV"}
      </div>
    </aside>
  )
}
