"use client"

import { useState } from "react"
import { MacWindow } from "../mac-window"
import { Film } from "lucide-react"
import { motion } from "framer-motion"

interface AppProps {
  onClose: () => void
}

export function VideosApp({ onClose }: AppProps) {
  const [openVideo, setOpenVideo] = useState(false)

  return (
    <>
      <MacWindow title="Memories" onClose={onClose}>
        <div className="h-full bg-[#f6f6f6]">

          {/* Toolbar */}
          <div className="px-6 py-3 border-b border-black/5 text-sm text-gray-600">
            Videos
          </div>

          {/* Finder-style list */}
          <div className="px-6 py-4">
            {/* Header */}
            <div className="grid grid-cols-4 text-xs text-gray-400 pb-2 border-b border-black/5">
              <span>Name</span>
              <span>Kind</span>
              <span>Date Modified</span>
              <span>Size</span>
            </div>

            {/* Item */}
            <motion.div
              onClick={() => setOpenVideo(true)}
              whileHover={{ backgroundColor: "rgba(0,0,0,0.04)" }}
              className="grid grid-cols-4 items-center py-3 rounded-md cursor-pointer text-sm"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-yellow-400 flex items-center justify-center">
                  ☀️
                </div>
                <span className="font-medium text-gray-800">
                  My Yellow ☀️
                </span>
              </div>

              <span className="text-gray-600">Video</span>
              <span className="text-gray-600">Today</span>
              <span className="text-gray-600">—</span>
            </motion.div>
          </div>
        </div>
      </MacWindow>

      {/* Video Preview (macOS-style) */}
      {openVideo && (
        <MacWindow
          title="My Yellow ☀️"
          onClose={() => setOpenVideo(false)}
        >
          <div className="bg-black flex items-center justify-center p-4">
            <video
              src="/videos/video.mp4"
              controls
              autoPlay
              className="max-w-full max-h-[70vh] rounded-lg shadow-xl"
            />
          </div>
        </MacWindow>
      )}
    </>
  )
}
