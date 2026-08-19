import { motion } from "framer-motion"

export default function ReviewMarker({ review, isActive, onSelect, scale = 1 }) {
  const size = 30 * scale
  const fontSize = 11 * scale

  return (
    <motion.button
      onClick={(e) => {
        e.stopPropagation()
        onSelect(review.id)
      }}
      aria-label={`Review marker ${review.label}: ${review.title}`}
      className="absolute z-10"
      style={{
        left: `${review.x}%`,
        top: `${review.y}%`,
        transform: "translate(-50%, -50%)",
      }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.9 }}
    >
      <motion.div
        className="flex items-center justify-center rounded-full font-semibold border-2 transition-colors duration-150"
        style={{
          width: size,
          height: size,
          fontSize,
          backgroundColor: isActive ? "var(--color-accent)" : "white",
          color: isActive ? "white" : "var(--color-accent)",
          borderColor: isActive ? "var(--color-accent)" : "rgba(79, 70, 229, 0.4)",
          boxShadow: isActive
            ? "0 0 0 4px rgba(79, 70, 229, 0.15), 0 2px 8px rgba(79, 70, 229, 0.25)"
            : "0 1px 4px rgba(0, 0, 0, 0.08), 0 0 0 0px rgba(79, 70, 229, 0)",
        }}
        animate={{
          boxShadow: isActive
            ? "0 0 0 4px rgba(79, 70, 229, 0.15), 0 2px 8px rgba(79, 70, 229, 0.25)"
            : "0 1px 4px rgba(0, 0, 0, 0.08), 0 0 0 0px rgba(79, 70, 229, 0)",
        }}
        transition={{ duration: 0.2 }}
      >
        {review.label}
      </motion.div>
    </motion.button>
  )
}
