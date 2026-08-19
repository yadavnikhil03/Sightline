import { motion } from "framer-motion"
import HeroDemo from "./HeroDemo"

export default function Hero() {
  const handleScroll = (e, target) => {
    e.preventDefault()
    const el = document.querySelector(target)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(79, 70, 229, 0.04) 0%, transparent 70%)"
      }} />

      <div className="section-container">
        <div className="pt-36 sm:pt-44 lg:pt-48 pb-14 sm:pb-20 text-center max-w-2xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-[0.2em] mb-5"
            style={{ color: "var(--color-accent)" }}
          >
            Visual Website Review
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[2.5rem] sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[-0.025em] leading-[1.08] mb-6"
          >
            See the problem.
            <br />
            Point to it.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[1.05rem] sm:text-lg leading-relaxed mb-10 max-w-md mx-auto"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Review websites directly on the interface. Point to what needs
            fixing, leave feedback in context, and move from &ldquo;something
            feels off&rdquo; to &ldquo;fixed.&rdquo;
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#cta"
              onClick={(e) => handleScroll(e, "#cta")}
              className="inline-flex items-center px-7 py-3 text-sm font-medium text-white rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-accent/20"
              style={{ backgroundColor: "var(--color-accent)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "var(--color-accent-hover)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "var(--color-accent)")
              }
            >
              Start Reviewing
            </a>
            <a
              href="#product"
              onClick={(e) => handleScroll(e, "#product")}
              className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium transition-colors"
              style={{ color: "var(--color-text-secondary)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-text)")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--color-text-secondary)")
              }
            >
              See it in action
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 6l4 4 4-4" />
              </svg>
            </a>
          </motion.div>
        </div>

        <div className="pb-20 sm:pb-28">
          <HeroDemo />
        </div>
      </div>
    </section>
  )
}
