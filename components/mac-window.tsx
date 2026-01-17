"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface MacWindowProps {
  title: string
  children: ReactNode
  onClose: () => void
  expanded?: boolean
  onToggleExpand?: () => void
}

export function MacWindow({
  title,
  children,
  onClose,
  expanded = false,
  onToggleExpand,
}: MacWindowProps) {
  return (
    <motion.div
      className="fixed inset-0 z-30 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/10 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Window */}
      <motion.div
        layout
        className={`
          relative bg-white/90 backdrop-blur-xl shadow-2xl overflow-hidden
          flex flex-col
          ${
            expanded
              ? "w-[1200px] h-[90vh] rounded-2xl"
              : "w-[960px] h-[80vh] rounded-2xl"
          }
        `}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 30,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title bar */}
        <div className="h-10 flex items-center px-4 bg-white/60 border-b border-black/10 relative">
          {/* Traffic lights */}
          <div className="flex gap-2 group">
            {/* Close */}
            <button
              onClick={onClose}
              className="w-3 h-3 rounded-full bg-red-500 hover:brightness-110 transition"
            />

            {/* Minimize (acts like close, macOS-style) */}
            <button
              onClick={onClose}
              className="w-3 h-3 rounded-full bg-yellow-400 hover:brightness-110 transition"
            />

            {/* Expand / Restore */}
            <button
              onClick={onToggleExpand}
              className="w-3 h-3 rounded-full bg-green-500 hover:brightness-110 transition"
            />
          </div>

          {/* Title */}
          <div className="absolute left-1/2 -translate-x-1/2 text-sm font-medium text-gray-700">
            {title}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          {children}
        </div>
      </motion.div>
    </motion.div>
  )
}
