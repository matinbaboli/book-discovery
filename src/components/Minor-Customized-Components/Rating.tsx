"use client";
import { StarIcon } from "@phosphor-icons/react";

interface RatingProps {
  rating: number;
}

const Rating = ({ rating }: RatingProps) => {
  return (
    <div className="flex items-center gap-0.75">
      {[1, 2, 3, 4, 5].map((star) => {
        const fill = Math.max(0, Math.min(1, rating - star + 1));

        return (
          <span key={star} className="relative">
            <StarIcon weight="bold" size={20} className="text-gray-300" />

            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${fill * 100}%` }}
            >
              <StarIcon
                weight="bold"
                size={20}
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
