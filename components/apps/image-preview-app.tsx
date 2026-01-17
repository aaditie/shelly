"use client"

import { motion } from "framer-motion"
import { MacWindow } from "../mac-window"

interface ImagePreviewAppProps {
  image: string
  title: string
  onClose: () => void
}

export function ImagePreviewApp({
  image,
  title,
  onClose,
}: ImagePreviewAppProps) {
  return (
    <MacWindow title={title} onClose={onClose}>
      <motion.div
        className="flex-1 bg-black flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.2 }}
      >
        <img
          src={image}
          alt={title}
          className="max-w-full max-h-[80vh] object-contain rounded"
        />
      </motion.div>
    </MacWindow>
  )
}
