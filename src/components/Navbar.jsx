import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const NAV_LINKS = [
  { label: "Product", href: "#product" },
  { label: "How it works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [mobileOpen])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        height: scrolled ? 60 : 72,
        backgroundColor: scrolled ? "rgba(250, 250, 248, 0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid var(--color-border)" : "1px solid transparent",
      }}
    >
      <nav
        className="section-container flex items-center justify-between h-full"
        aria-label="Main navigation"
      >
        <a href="/" className="text-[17px] font-semibold tracking-tight text-text">
          Sightline
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-[13px] text-text-secondary hover:text-text transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href="#cta"
            onClick={(e) => handleNavClick(e, "#cta")}
            className="inline-flex items-center px-4 py-2 text-[13px] font-medium text-white rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-accent/20"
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
        </div>

        <button
          className="md:hidden relative w-8 h-8 flex items-center justify-center"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <div className="flex flex-col gap-[5px]">
            <span
              className="block w-[18px] h-[1.5px] bg-text transition-all duration-200 origin-center"
              style={
                mobileOpen
                  ? { transform: "rotate(45deg) translate(2.5px, 2.5px)" }
                  : {}
              }
            />
            <span
              className="block w-[18px] h-[1.5px] bg-text transition-all duration-200"
              style={mobileOpen ? { opacity: 0 } : {}}
            />
            <span
              className="block w-[18px] h-[1.5px] bg-text transition-all duration-200 origin-center"
              style={
                mobileOpen
                  ? { transform: "rotate(-45deg) translate(2.5px, -2.5px)" }
                  : {}
              }
            />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-b border-border"
            style={{ backgroundColor: "rgba(250, 250, 248, 0.98)", backdropFilter: "blur(12px)" }}
          >
            <div className="flex flex-col gap-1 px-6 py-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-[15px] py-2 text-text-secondary hover:text-text transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#cta"
                onClick={(e) => handleNavClick(e, "#cta")}
                className="inline-flex items-center justify-center mt-3 px-4 py-2.5 text-sm font-medium text-white rounded-lg"
                style={{ backgroundColor: "var(--color-accent)" }}
              >
                Start Reviewing
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
