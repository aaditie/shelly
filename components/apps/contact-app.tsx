"use client"

import { MacWindow } from "../mac-window"

export function MessagesApp({
  onClose,
  zoomed,
  onToggleZoom,
}: {
  onClose: () => void
  zoomed: boolean
  onToggleZoom: () => void
}) {
  return (
    <MacWindow
      title="Messages"
      onClose={onClose}
      expanded={zoomed}
      onToggleExpand={onToggleZoom}
    >
      <div className="flex h-full bg-white">
        {/* LEFT SIDEBAR */}
        <div className="w-64 border-r border-gray-200 bg-[#f5f5f7]">
          <div className="px-4 py-3 text-sm font-medium text-gray-600">
            Messages
          </div>

          {/* CHAT ROW */}
          <div className="mx-2 mt-2 flex items-center gap-3 rounded-lg bg-blue-500 px-3 py-2 text-white">
            <div className="h-9 w-9 rounded-full bg-yellow-400 flex items-center justify-center text-lg">
              🌻
            </div>

            <div className="flex-1 overflow-hidden">
              <div className="text-sm font-semibold">sitabhog</div>
              <div className="text-xs truncate opacity-90">
                i love you itta zyada na cutiepie
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT CHAT AREA */}
        <div className="flex flex-1 flex-col bg-white">
          {/* CHAT HEADER */}
          <div className="flex items-center gap-3 border-b border-gray-200 px-6 py-3">
            <div className="h-8 w-8 rounded-full bg-yellow-400 flex items-center justify-center text-sm">
              🌻
            </div>
            <div className="text-sm font-semibold text-gray-900">
              sitabhog
            </div>
          </div>

          {/* MESSAGES */}
          <div className="flex-1 overflow-y-auto bg-white px-6 py-4 space-y-4 pb-24">
            {/* Text bubble */}
            <div className="max-w-md rounded-2xl bg-gray-200 px-4 py-2 text-sm text-gray-900">
              i love you itta zyada na cutiepie
            </div>

            {/* Image bubble */}
            <div className="max-w-xs rounded-2xl overflow-hidden">
              <img
                src="/messages/kuromi.jpg"
                alt="kuromi"
                className="w-full h-auto rounded-2xl"
              />
            </div>
          </div>

          {/* INPUT BAR */}
          <div className="border-t border-gray-200 px-4 py-3 bg-white">
            <div className="rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-400">
              iMessage
            </div>
          </div>
        </div>
      </div>
    </MacWindow>
  )
}
