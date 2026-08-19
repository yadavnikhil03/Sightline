import { motion, AnimatePresence } from "framer-motion"

export default function ReviewPanel({ review, compact = false }) {
  if (!review) return null

  const resolved = review.status === "resolved"

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={review.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2 }}
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <span
              className="flex items-center justify-center w-6 h-6 rounded-full text-[11px] font-semibold text-white shrink-0"
              style={{ backgroundColor: "var(--color-accent)" }}
            >
              {review.label}
            </span>
            <span className={`font-medium leading-tight ${compact ? "text-sm" : "text-[15px]"}`}>
              {review.title}
            </span>
          </div>
          <span
            className={`shrink-0 text-[11px] font-medium px-2 py-0.5 rounded-full ${
              resolved
                ? "bg-green-50 text-success"
                : "bg-amber-50 text-amber-600"
            }`}
          >
            {resolved ? "Resolved" : "Open"}
          </span>
        </div>

        <p className={`text-text-secondary leading-relaxed ${compact ? "text-sm mb-3" : "text-[14px] mb-4"}`}>
          {review.comment}
        </p>

        <div className="flex items-center justify-between text-xs text-text-tertiary">
          <div className="flex items-center gap-2.5">
            <span
              className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-semibold text-white"
              style={{ backgroundColor: "#94A3B8" }}
            >
              {review.author.charAt(0)}
            </span>
            <span className="font-medium">{review.author}</span>
          </div>
          <span>{review.time}</span>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
