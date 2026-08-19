import { useRef } from "react"
import { motion, useInView } from "framer-motion"

export default function BeforeAfter() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section ref={ref} className="py-20 sm:py-28">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 items-start max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-text-tertiary mb-4">
              Before
            </p>
            <div className="flex items-start gap-2.5">
              <div className="w-7 h-7 rounded-full bg-gray-200 shrink-0 mt-0.5" />
              <div className="px-3.5 py-2.5 rounded-xl rounded-tl-sm bg-bg-elevated border border-border text-[13px] text-text-secondary leading-relaxed">
                &ldquo;Something feels off with the hero spacing.&rdquo;
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-text-tertiary mb-4">
              Sightline
            </p>
            <div className="relative rounded-xl border border-border bg-white p-4 overflow-hidden">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-full h-3 rounded bg-gray-100" />
              </div>
              <div className="w-3/4 h-2 rounded bg-gray-50 mb-4" />
              <div className="relative inline-block">
                <div className="px-3 py-1.5 bg-gray-50 rounded-md text-xs text-gray-500 border border-gray-100">
                  Hero Section
                </div>
                <span
                  className="absolute -top-2.5 -right-2.5 w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white shadow-sm"
                  style={{ backgroundColor: "var(--color-accent)" }}
                >
                  01
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.24 }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-text-tertiary mb-4">
              After
            </p>
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-green-50 border border-green-100">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="9" fill="#16A34A" />
                <path d="M5.5 9l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-[14px] font-medium" style={{ color: "var(--color-success)" }}>
                Resolved
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
