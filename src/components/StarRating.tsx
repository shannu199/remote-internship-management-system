
import React from 'react';
import { Star } from 'lucide-react';
import { cn } from '../lib/utils';

interface StarRatingProps {
  rating: number;
  max?: number;
  onRate?: (rating: number) => void;
  readonly?: boolean;
}

export const StarRating = ({ rating, max = 5, onRate, readonly = false }: StarRatingProps) => {
  return (
    <div className="flex gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <button
          key={i}
          type="button"
          disabled={readonly}
          onClick={() => onRate?.(i + 1)}
          className={cn(
            "transition-colors",
            readonly ? "cursor-default" : "cursor-pointer hover:scale-110",
            i < rating ? "text-yellow-400 fill-yellow-400" : "text-zinc-300"
          )}
        >
          <Star className="w-5 h-5" />
        </button>
      ))}
    </div>
  );
};
