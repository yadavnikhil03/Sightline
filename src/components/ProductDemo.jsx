import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { showcaseReviews } from "../data/reviewData"
import ReviewMarker from "./ReviewMarker"

function DeviceToggle({ active, onChange }) {
  const devices = [
    { id: "desktop", label: "Desktop", icon: "M4 3h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V4a1 1 0 011-1zm4 16h8m-4-3v3" },
    { id: "tablet", label: "Tablet", icon: "M6 2h12a2 2 0 012 2v16a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2zm6 18h.01" },
    { id: "mobile", label: "Mobile", icon: "M8 2h8a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 012-2zm4 18h.01" },
  ]

  return (
    <div className="flex items-center gap-0.5 p-1 rounded-lg" style={{ backgroundColor: "#E8E8E5" }}>
      {devices.map((d) => (
        <button
          key={d.id}
          onClick={() => onChange(d.id)}
          aria-label={d.label}
          className={`p-1.5 rounded-md transition-all duration-150 ${
            active === d.id ? "bg-white shadow-sm" : "hover:bg-white/50"
          }`}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: active === d.id ? 1 : 0.5 }}>
            <path d={d.icon} />
          </svg>
        </button>
      ))}
    </div>
  )
}

function StatusFilter({ active, onChange, reviews }) {
  const counts = {
    all: reviews.length,
    open: reviews.filter((r) => r.status === "open").length,
    resolved: reviews.filter((r) => r.status === "resolved").length,
  }

  return (
    <div className="flex items-center gap-1 text-xs">
      {["all", "open", "resolved"].map((f) => (
        <button
          key={f}
          onClick={() => onChange(f)}
          className={`px-2.5 py-1 rounded-md capitalize transition-all duration-150 ${
            active === f
              ? "bg-accent text-white font-medium"
              : "text-text-secondary hover:text-text hover:bg-bg-elevated"
          }`}
        >
          {f} ({counts[f]})
        </button>
      ))}
    </div>
  )
}

function ShowcaseWebsite() {
  return (
    <div className="bg-white overflow-hidden" style={{ minHeight: 380 }}>
      <div className="px-5 py-3 flex items-center justify-between border-b border-gray-100">
        <span className="text-xs font-semibold text-gray-800 tracking-tight">Meridian Labs</span>
        <div className="hidden sm:flex items-center gap-4">
          <span className="text-[11px] text-gray-400">Platform</span>
          <span className="text-[11px] text-gray-400">Pricing</span>
          <span className="text-[11px] text-gray-400">Docs</span>
          <span className="text-[11px] px-2.5 py-1 rounded-md bg-gray-900 text-white font-medium">Sign up</span>
        </div>
      </div>

      <div className="px-5 py-10 sm:py-12">
        <p className="text-[10px] uppercase tracking-[0.15em] text-gray-400 mb-2 font-medium">Analytics Platform</p>
        <h3 className="text-base sm:text-lg font-semibold text-gray-900 leading-snug mb-2 max-w-xs tracking-tight">
          Understand your users before they leave
        </h3>
        <p className="text-[11px] text-gray-500 leading-relaxed mb-5 max-w-sm">
          Real-time behavioral analytics that help product teams ship better experiences, faster.
        </p>
        <div className="flex gap-2">
          <span className="px-3 py-1.5 bg-gray-900 text-white text-[11px] rounded-md font-medium">Get started</span>
          <span className="px-3 py-1.5 text-gray-500 text-[11px] rounded-md border border-gray-200">Learn more</span>
        </div>
      </div>

      <div className="px-5 pb-6">
        <div className="grid grid-cols-3 gap-3">
          {["Sessions", "Bounce Rate", "Avg. Duration"].map((label) => (
            <div key={label} className="p-3 rounded-lg bg-gray-50 border border-gray-100">
              <p className="text-[10px] text-gray-400 mb-1.5">{label}</p>
              <div className="w-2/3 h-3 rounded bg-gray-200" />
            </div>
          ))}
        </div>
      </div>

      <div className="px-5 pb-6">
        <p className="text-[11px] font-medium text-gray-700 mb-2">Recent updates</p>
        {[1, 2].map((i) => (
          <div key={i} className="flex items-center gap-3 py-2.5 border-t border-gray-50">
            <div className="w-6 h-6 rounded-full bg-gray-100 shrink-0" />
            <div className="flex-1">
              <div className="w-1/2 h-2.5 rounded bg-gray-100 mb-1" />
              <div className="w-1/3 h-2 rounded bg-gray-50" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ProductDemo() {
  const [activeId, setActiveId] = useState(2)
  const [device, setDevice] = useState("desktop")
  const [filter, setFilter] = useState("all")
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, margin: "-100px" })

  const filtered = filter === "all"
    ? showcaseReviews
    : showcaseReviews.filter((r) => r.status === filter)

  const widthMap = { desktop: "100%", tablet: "75%", mobile: "50%" }

  return (
    <section id="product" ref={sectionRef} className="py-24 sm:py-36">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-xl mx-auto mb-14 sm:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight mb-4">
            Feedback, exactly where it belongs.
          </h2>
          <p className="text-base sm:text-lg" style={{ color: "var(--color-text-secondary)" }}>
            Stop explaining where the problem is. Show it.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="demo-shadow rounded-2xl overflow-hidden border border-border"
        >
          <div className="flex items-center justify-between px-4 sm:px-5 py-3 border-b border-border" style={{ backgroundColor: "#F0F0EE" }}>
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "#FF5F57" }} />
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "#FEBC2E" }} />
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: "#28C840" }} />
              </div>
              <div className="px-3 py-1 rounded-md text-xs text-text-tertiary hidden sm:block" style={{ backgroundColor: "#E8E8E5" }}>
                meridian-labs.com
              </div>
            </div>
            <div className="flex items-center gap-3">
              <DeviceToggle active={device} onChange={setDevice} />
              <div className="hidden sm:flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-[11px] text-text-tertiary font-medium tracking-tight">Sightline</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row bg-bg-elevated">
            <div className="flex-1 p-2 sm:p-3 overflow-hidden">
              <div
                className="relative mx-auto transition-all duration-500"
                style={{ width: widthMap[device], maxWidth: "100%" }}
              >
                <ShowcaseWebsite />
                {showcaseReviews.map((review) => (
                  <ReviewMarker
                    key={review.id}
                    review={review}
                    isActive={activeId === review.id}
                    onSelect={setActiveId}
                    scale={0.85}
                  />
                ))}
              </div>
            </div>

            <div className="lg:w-72 xl:w-80 border-t lg:border-t-0 lg:border-l border-border bg-bg">
              <div className="px-4 sm:px-5 pt-4 pb-2.5 flex items-center justify-between border-b border-border">
                <span className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                  Reviews
                </span>
                <span className="text-[11px] text-text-tertiary">
                  {showcaseReviews.filter((r) => r.status === "open").length} open
                </span>
              </div>

              <div className="px-4 sm:px-5 py-3">
                <StatusFilter active={filter} onChange={setFilter} reviews={showcaseReviews} />
              </div>

              <div className="px-4 sm:px-5 pb-4 flex flex-col gap-2 max-h-[420px] overflow-y-auto">
                {filtered.map((review) => (
                  <button
                    key={review.id}
                    onClick={() => setActiveId(review.id)}
                    className={`text-left w-full rounded-lg border p-3.5 transition-all duration-150 ${
                      activeId === review.id
                        ? "border-accent bg-accent-subtle shadow-sm"
                        : "border-border hover:border-border-strong hover:bg-bg-elevated"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-semibold text-white shrink-0"
                          style={{ backgroundColor: "var(--color-accent)" }}
                        >
                          {review.label}
                        </span>
                        <span className="text-[13px] font-medium leading-tight">{review.title}</span>
                      </div>
                      <span
                        className={`shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded-full ${
                          review.status === "resolved"
                            ? "bg-green-50 text-success"
                            : "bg-amber-50 text-amber-600"
                        }`}
                      >
                        {review.status === "resolved" ? "Resolved" : "Open"}
                      </span>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed line-clamp-2 mb-2">
                      {review.comment}
                    </p>
                    <div className="flex items-center gap-2 text-[10px] text-text-tertiary">
                      <span className="font-medium">{review.author}</span>
                      <span>·</span>
                      <span>{review.time}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
