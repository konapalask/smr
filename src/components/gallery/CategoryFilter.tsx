import React from 'react';
import { motion } from 'framer-motion';

interface CategoryFilterProps {
  categories: string[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  countMap?: Record<string, number>;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  activeCategory,
  onSelectCategory,
  countMap = {},
}) => {
  return (
    <div className="flex items-center gap-1 sm:gap-2 md:gap-3 overflow-x-auto no-scrollbar py-2 border-b border-white/10">
      {categories.map((category) => {
        const isActive = activeCategory === category;
        const count = countMap[category];

        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`relative px-4 py-2 text-xs md:text-sm uppercase tracking-wider font-light transition-colors duration-300 whitespace-nowrap cursor-pointer select-none rounded-full ${
              isActive ? 'text-white font-medium' : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <span className="relative z-10 flex items-center gap-1.5">
              <span>{category}</span>
              {count !== undefined && (
                <span className="text-[10px] font-mono text-zinc-500">
                  [{count}]
                </span>
              )}
            </span>

            {/* Smooth animated active pill/line */}
            {isActive && (
              <motion.div
                layoutId="activeCategoryPill"
                className="absolute inset-0 rounded-full bg-white/10 border border-white/20"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
