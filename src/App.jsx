import { useEffect, useState } from "react"
import Lenis from "lenis"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import ProductDemo from "./components/ProductDemo"
import HowItWorks from "./components/HowItWorks"
import BeforeAfter from "./components/BeforeAfter"
import FinalCTA from "./components/FinalCTA"
import Footer from "./components/Footer"

export default function App() {
  const [easterEgg, setEasterEgg] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (!prefersReduced) {
      const lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      })

      function raf(time) {
        lenis.raf(time)
        requestAnimationFrame(raf)
      }

      requestAnimationFrame(raf)
      return () => lenis.destroy()
    }
  }, [])

  useEffect(() => {
    const handler = (e) => {
      if (e.shiftKey && e.key === "?") {
        setEasterEgg(true)
        setTimeout(() => setEasterEgg(false), 3000)
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProductDemo />
        <HowItWorks />
        <BeforeAfter />
        <FinalCTA />
      </main>
      <Footer />

      {easterEgg && (
        <div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg text-sm font-medium text-white shadow-lg"
          style={{
            backgroundColor: "var(--color-accent)",
            animation: "fadeInUp 0.3s ease",
          }}
        >
          The best feedback is the kind you can point to.
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translate(-50%, 8px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
      `}</style>
    </>
  )
}
