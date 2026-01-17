"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { MacWindow } from "../mac-window"

interface AppProps {
  onClose: () => void
}

const TOTAL_PHOTOS = 62

const photos = Array.from({ length: TOTAL_PHOTOS }, (_, i) => ({
  id: i + 1,
  src: `/photos/${i + 1}.jpeg`,
}))

export function PhotosApp({ onClose }: AppProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)

  return (
    <>
      <MacWindow title="Photos" onClose={onClose}>
        <div className="p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-800">Library</h2>
            <p className="text-sm text-gray-500">{TOTAL_PHOTOS} Photos</p>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
            {photos.map((photo, index) => (
              <motion.button
                key={photo.id}
                className="relative aspect-square overflow-hidden rounded-lg bg-gray-100"
                onClick={() => setSelectedPhoto(photo.src)}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.01 }}
                whileHover={{ scale: 1.03 }}
              >
                <img
                  src={photo.src}
                  alt={`Photo ${photo.id}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </motion.button>
            ))}
          </div>
        </div>
      </MacWindow>

      {selectedPhoto && (
        <motion.div
          className="fixed inset-0 z-[999] bg-black/80 flex items-center justify-center"
          onClick={() => setSelectedPhoto(null)}
        >
          <motion.img
            src={selectedPhoto}
            className="max-w-[90vw] max-h-[90vh] rounded-xl shadow-2xl"
          />
        </motion.div>
      )}
    </>
  )
}
