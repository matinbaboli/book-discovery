"use client";
import { StarIcon } from "@phosphor-icons/react";

interface RatingProps {
  rating: number;
}

const Rating = ({ rating }: RatingProps) => {
  return (
    <div className="flex items-center gap-0.75">
      <p className="mr-1.5 font-heading text-xl font-medium text-white">
        {rating}
      </p>
      <p className="mr-1.5 -translate-y-1 text-lg font-medium text-white">.</p>
      {[1, 2, 3, 4, 5].map((star) => {
        const fill = Math.max(0, Math.min(1, rating - star + 1));

        return (
          <span key={star} className="relative">
            <StarIcon weight="fill" size={18} className="text-gray-300" />

            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <StarIcon
                weight="fill"
                size={18}
                className="fill-yellow-400 text-yellow-400"
              />
            </span>
          </span>
        );
      })}
    </div>
  );
};

export default Rating;
