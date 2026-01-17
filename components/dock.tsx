"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import type { AppType } from "./desktop"

interface DockProps {
  onOpenApp: (app: AppType) => void
  activeApp: AppType
}

const dockItems = [
  { id: "photos" as const, icon: "/icons/photos.png", label: "Photos" },
  { id: "notes" as const, icon: "/icons/notes.png", label: "Notes" },
  { id: "videos" as const, icon: "/icons/videos.png", label: "Memories" },
  { id: "messages" as const, icon: "/icons/contact.png", label: "Messages" },
]

export function Dock({ onOpenApp, activeApp }: DockProps) {
  const [hovered, setHovered] = useState<AppType | null>(null)

  return (
    <motion.div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 180, damping: 26 }}
    >
      {/* macOS Dock container */}
      <div className="flex items-end gap-3 px-5 py-2.5 rounded-3xl backdrop-blur-xl bg-white/40 shadow-2xl border border-white/40">
        {dockItems.map((item) => (
          <DockIcon
            key={item.id}
            {...item}
            activeApp={activeApp}
            hovered={hovered}
            setHovered={setHovered}
            onClick={() => onOpenApp(item.id)}
          />
        ))}
      </div>
    </motion.div>
  )
}

interface DockIconProps {
  id: AppType
  icon: string
  label: string
  activeApp: AppType
  hovered: AppType | null
  setHovered: (id: AppType | null) => void
  onClick: () => void
}

function DockIcon({
  id,
  icon,
  label,
  activeApp,
  hovered,
  setHovered,
  onClick,
}: DockIconProps) {
  const isHovered = hovered === id
  const isActive = activeApp === id

  return (
    <motion.button
      className="relative flex flex-col items-center select-none"
      onMouseEnter={() => setHovered(id)}
      onMouseLeave={() => setHovered(null)}
      onClick={onClick}
      animate={{
        scale: isHovered ? 1.35 : 1,
        y: isHovered ? -12 : 0,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
    >
      {/* Tooltip */}
      <motion.span
        className="absolute -top-8 px-2 py-1 text-xs bg-black/70 text-white rounded"
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 4 }}
        transition={{ duration: 0.15 }}
      >
        {label}
      </motion.span>

      {/* Icon */}
      <motion.img
        src={icon}
        alt={label}
        className="w-14 h-14 object-contain drop-shadow-xl"
        animate={{
          scale: isActive ? 1.05 : 1,
        }}
        transition={{ type: "spring", stiffness: 250, damping: 22 }}
      />

      {/* Active dot */}
      {isActive && (
        <motion.div
          className="absolute -bottom-2 w-1.5 h-1.5 rounded-full bg-white"
          layoutId="dockActiveIndicator"
        />
      )}
    </motion.button>
  )
}
