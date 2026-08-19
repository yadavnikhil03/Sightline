import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { heroReviews } from "../data/reviewData"
import ReviewMarker from "./ReviewMarker"
import ReviewPanel from "./ReviewPanel"

function FictionalWebsite({ activeId, reviews, onSelect }) {
  const activeReview = reviews.find((r) => r.id === activeId)
  const activeRegion = activeReview?.region

  return (
    <div className="relative bg-white overflow-hidden" style={{ minHeight: 300 }}>
      <div className="px-5 sm:px-8 pt-5 sm:pt-6 pb-3 sm:pb-4 flex items-center justify-between border-b border-gray-100">
        <span className="text-sm font-semibold text-gray-900 tracking-tight">Acme Studio</span>
        <div className="hidden sm:flex items-center gap-5">
          <span className="text-xs text-gray-400">Work</span>
          <span className="text-xs text-gray-400">About</span>
          <span className="text-xs text-gray-400">Contact</span>
        </div>
      </div>

      <div className="relative px-5 sm:px-8 py-8 sm:py-14">
        <div className="max-w-[280px]">
          <p className="text-[10px] uppercase tracking-[0.15em] text-gray-400 mb-3 font-medium">
            Design & Development
          </p>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 leading-snug mb-3 tracking-tight">
            We craft digital experiences that feel right
          </h3>
          <p className="text-xs text-gray-500 leading-relaxed mb-5">
            Strategy, design, and engineering for teams that care about every pixel.
          </p>
          <div className="inline-block px-4 py-2 bg-gray-900 text-white text-xs font-medium rounded-md">
            View our work
          </div>
        </div>

        <div className="absolute right-5 sm:right-8 top-8 sm:top-14 bottom-8 sm:bottom-14 w-[35%] hidden sm:flex items-center justify-center rounded-xl overflow-hidden" style={{
          background: "linear-gradient(135deg, #f0f0ee 0%, #e8e8e5 50%, #f5f5f2 100%)"
        }}>
          <div className="w-16 h-16 rounded-xl" style={{
            background: "linear-gradient(135deg, #d1d1cf, #e5e5e3)"
          }} />
        </div>

        <AnimatePresence>
          {activeRegion && (
            <motion.div
              key={activeId}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="absolute pointer-events-none rounded"
              style={{
                left: `${activeRegion.x}%`,
                top: `${activeRegion.y}%`,
                width: `${activeRegion.w}%`,
                height: `${activeRegion.h}%`,
                border: "1.5px dashed var(--color-accent)",
                backgroundColor: "rgba(79, 70, 229, 0.03)",
              }}
            />
          )}
        </AnimatePresence>

        {reviews.map((review) => (
          <ReviewMarker
            key={review.id}
            review={review}
            isActive={activeId === review.id}
            onSelect={onSelect}
            scale={0.9}
          />
        ))}
      </div>
    </div>
  )
}

export default function HeroDemo() {
  const [activeId, setActiveId] = useState(1)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
      className="demo-glow rounded-2xl overflow-hidden"
    >
      <div className="flex items-center gap-3 px-4 sm:px-5 py-3 border-b border-border" style={{
        backgroundColor: "#F0F0EE"
      }}>
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "#FF5F57" }} />
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "#FEBC2E" }} />
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "#28C840" }} />
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="px-4 py-1.5 rounded-md text-xs text-text-tertiary" style={{ backgroundColor: "#E8E8E5" }}>
            acme-studio.com
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[11px] text-text-tertiary font-medium tracking-tight">Sightline</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row bg-bg-elevated">
        <div className="flex-1 relative">
          <FictionalWebsite activeId={activeId} reviews={heroReviews} onSelect={setActiveId} />
        </div>

        <div className="lg:w-72 xl:w-80 border-t lg:border-t-0 lg:border-l border-border bg-bg">
          <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-border">
            <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
              Review
            </span>
            <span className="text-[11px] text-text-tertiary">
              {heroReviews.filter((r) => r.status === "open").length} open
            </span>
          </div>
          <div className="p-4 sm:p-5">
            <ReviewPanel review={heroReviews.find((r) => r.id === activeId)} />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
