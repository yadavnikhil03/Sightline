import { useRef } from "react"
import { motion, useInView } from "framer-motion"

export default function FinalCTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="cta" ref={ref} className="py-32 sm:py-44 border-t border-border">
      <div className="section-container text-center">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight mb-12"
        >
          Stop describing what looks wrong.
          <br />
          <span style={{ color: "var(--color-text-secondary)" }}>
            Point to it instead.
          </span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <a
            href="#"
            className="inline-flex items-center px-8 py-3.5 text-[15px] font-medium text-white rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-accent/20"
            style={{ backgroundColor: "var(--color-accent)" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = "var(--color-accent-hover)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = "var(--color-accent)")
            }
            onClick={(e) => e.preventDefault()}
          >
            Start Reviewing
          </a>
        </motion.div>
      </div>
    </section>
  )
}
