"use client"

import { motion } from "framer-motion"

interface DesktopImageIconProps {
  image: string
  label: string
  onOpen: () => void
}

export function DesktopImageIcon({
  image,
  label,
  onOpen,
}: DesktopImageIconProps) {
  let clickTimeout: NodeJS.Timeout | null = null

  function handleClick() {
    if (clickTimeout) {
      clearTimeout(clickTimeout)
      clickTimeout = null
      onOpen() // DOUBLE CLICK
    } else {
      clickTimeout = setTimeout(() => {
        clickTimeout = null
      }, 250)
    }
  }

  return (
    <motion.div
      className="flex flex-col items-center cursor-default select-none"
      onClick={handleClick}
      whileHover={{ scale: 1.05 }}
    >
      {/* Thumbnail */}
      <div className="w-24 h-24 rounded-md overflow-hidden border border-white/40 shadow-xl bg-white">
        <img
          src={image}
          alt={label}
          className="w-full h-full object-cover"
          draggable={false}
        />
      </div>

      {/* Label */}
      <span className="mt-2 text-sm text-white drop-shadow">
        {label}
      </span>
    </motion.div>
  )
}
