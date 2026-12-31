/* ============================================
   src/components/ui/stars.tsx
   RATING BINTANG REUSABLE
   ============================================ */

import { Star } from "lucide-react";

const Stars = ({ rating, size = 12 }: { rating: number; size?: number }) => (
  <span className="flex gap-0.5" aria-label={`Rating ${rating} dari 5`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Star
        key={n}
        size={size}
        aria-hidden
        className={
          n <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-400"
        }
      />
    ))}
  </span>
);

export default Stars;
