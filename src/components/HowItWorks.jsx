import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { steps } from "../data/reviewData"

export default function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="how-it-works" ref={ref} className="py-24 sm:py-36 border-t border-border">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-md mx-auto mb-16 sm:mb-24"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4">
            How it works
          </h2>
          <p className="text-base" style={{ color: "var(--color-text-secondary)" }}>
            Three steps. No learning curve.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-16 max-w-3xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="text-center md:text-left"
            >
              <span
                className="block text-5xl sm:text-6xl font-bold mb-4 tabular-nums"
                style={{ color: "var(--color-border)" }}
              >
                {step.number}
              </span>
              <h3 className="text-lg font-semibold mb-2 tracking-tight">{step.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
