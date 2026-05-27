"use client"

import { useEffect, useState } from "react"

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      setProgress(Math.min(100, Math.max(0, scrollPercent)))
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-1 bg-white/[0.05]">
      <div
        className="h-full bg-gradient-to-r from-green-500 via-green-400 to-emerald-500 transition-all duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
      {/* Percentage indicator */}
      <div 
        className="absolute top-2 transition-all duration-150 ease-out"
        style={{ left: `calc(${progress}% - 14px)` }}
      >
        <span className={`
          text-[10px] font-medium tabular-nums
          ${progress > 0 ? 'text-green-500' : 'text-[#555]'}
        `}>
          {Math.round(progress)}%
        </span>
      </div>
    </div>
  )
}
