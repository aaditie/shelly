"use client"

import { useEffect, useState } from "react"
import { AnimatePresence } from "framer-motion"

import { Dock } from "./dock"
import { DesktopImageIcon } from "./desktop-image-icon"
import { ImagePreviewApp } from "./apps/image-preview-app"

import { PhotosApp } from "./apps/photos-app"
import { NotesApp } from "./apps/notes-app"
import { VideosApp } from "./apps/videos-app"
import { MessagesApp } from "./apps/contact-app"


export type AppType = "photos" | "notes" | "videos" | "messages" | null

export default function Desktop() {
  const [activeApp, setActiveApp] = useState<AppType>(null)
  const [zoomedApp, setZoomedApp] = useState<AppType | null>(null)
  const [openImage, setOpenImage] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Wallpaper */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/wallpapers/peakpx.jpg')" }}
      />

      {/* Menu bar */}
      <div className="absolute top-0 left-0 right-0 h-7 backdrop-blur-xl bg-white/30 border-b border-white/20 flex items-center px-4 z-50">
        <div className="text-xs font-semibold text-gray-800">
          Shelly’s Mac
        </div>

        <div className="ml-auto text-xs font-medium text-gray-700">
          {mounted &&
            new Date().toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
              hour: "numeric",
              minute: "2-digit",
            })}
        </div>
      </div>

      {/* Desktop icon */}
      <div className="absolute top-20 right-10 z-10">
        <DesktopImageIcon
          image="/desktop/shelly.png"
          label="Shelly"
          onOpen={() => setOpenImage("/desktop/shelly.png")}
        />
      </div>

      {/* Windows */}
      <AnimatePresence>
        {openImage && (
          <ImagePreviewApp
            image={openImage}
            title="Shelly"
            onClose={() => setOpenImage(null)}
          />
        )}

        {activeApp === "photos" && (
          <PhotosApp onClose={() => setActiveApp(null)} />
        )}

        {activeApp === "notes" && (
          <NotesApp onClose={() => setActiveApp(null)} />
        )}

        {activeApp === "videos" && (
          <VideosApp onClose={() => setActiveApp(null)} />
        )}

        {activeApp === "messages" && (
          <MessagesApp
    onClose={() => setActiveApp(null)}
    zoomed={false}
    onToggleZoom={() => {}}
  />
        )}
      </AnimatePresence>

      {/* Dock */}
      <Dock activeApp={activeApp} onOpenApp={setActiveApp} />
    </div>
  )
}
