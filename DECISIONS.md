# DECISIONS

### 1. Why this ingestion strategy over the obvious alternative you rejected?

This homepage uses deterministic local product-demo data. There is no backend, no API, and no ingestion pipeline. The demo data lives in a single JavaScript module and drives both the hero and showcase product interfaces. This is intentional — the challenge scope is a frontend homepage, and inventing a backend architecture would be fabrication.

### 2. What trade-off did you make under the time limit?

I prioritized one deeply interactive product demonstration over multiple marketing sections. The hero demo and product showcase both feature working review markers, active state transitions, region highlighting, and panel switching — all built as real React components rather than static images. The trade-off: I skipped dark mode entirely. A polished light mode that feels considered is better than a half-implemented light/dark toggle where one side has contrast issues and mismatched borders.

### 3. Where did you use AI tools?

AI assisted with scaffolding the initial component structure, generating the review data content, and writing the Tailwind utility compositions. Every component was reviewed for correctness — the interaction model, prop threading, animation timing, and responsive breakpoints were adjusted by hand. The fictional website content, marker positions, region coordinates, and overall design direction were specified manually. Nothing ships that I cannot explain line by line.
