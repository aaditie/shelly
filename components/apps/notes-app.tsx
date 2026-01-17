"use client"

import { PenLine } from "lucide-react"
import { MacWindow } from "../mac-window"

interface AppProps {
  onClose: () => void
}

export function NotesApp({ onClose }: AppProps) {
  return (
    <MacWindow title="I Love You" onClose={onClose}>
      <div className="flex h-full bg-[#f6f5f3]">
        {/* Sidebar */}
        <div className="w-56 bg-[#edeae6] border-r border-black/5 p-4">
          <h3 className="text-xs font-semibold text-gray-500 uppercase mb-4">
            Notes
          </h3>

          <ul className="space-y-2 text-sm">
            <li className="px-3 py-2 rounded-lg bg-[#facc15] font-medium">
              I Love You
            </li>
          </ul>
        </div>

        {/* Content */}
        <div className="flex-1 bg-[#fffdf8] p-10 overflow-y-auto">
          {/* Header */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-pink-500 flex items-center justify-center">
              <PenLine size={20} className="text-white" />
            </div>
            <h1 className="text-2xl font-semibold text-gray-900">
              I Love You
            </h1>
          </div>

          {/* Letter */}
          <div className="space-y-6 text-[17px] leading-8 text-gray-800 font-serif">
            <p>Hello bb,</p>

            <p>
              I think the best way to start this letter is by wishing us a happy
              second anniversary(hehe). Who would have thought, huh?
            </p>

            <p>
              These two years with you feel like a blur, a blur of happiness and
              contentment, so much yellow and green, and just an overwhelming
              amount of love. I loved every waking moment of it, from our
              funniest, cutest moments to our fights, from bahar ka khana to
              room ka sexxxxx, from roaming the streets hand in hand to video
              calls after dinner.
            </p>

            <p>
              I loved it all so deeply that I don’t think any word or paragraph
              in this world could ever truly capture it.
            </p>

            <p>
              There are so many things I love about you, from your watch
              obsession to the whole Linux thing (so nerdy), from the health and
              gym freak mind of yours to your immaculate music taste. In the
              next year, I want to love even more of you, as much as you’re
              willing to give me.
            </p>

            <p>
              And I can say this with certainty, I will love every single square
              inch of it.
            </p>

            <p>
              We have grown a lot in the last two years, both individually and
              as a couple, and I want the next year to bring even more growth,
              happiness, and fulfillment of all our dreams.
            </p>

            <p>
              Here is to two years and many more to come.
            </p>

            <div className="pt-10 text-right text-gray-500 flex items-center justify-end gap-2">
              <span className="text-pink-400">♥</span>
              <span className="italic">I love you, Aditi</span>
            </div>
          </div>
        </div>
      </div>
    </MacWindow>
  )
}
