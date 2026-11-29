import React from 'react';
import { Beef, Pizza, UtensilsCrossed, CupSoda } from 'lucide-react';

const CATEGORY_ICONS = {
  burger: Beef,
  pizza: Pizza,
  taco: UtensilsCrossed,
  drink: CupSoda,
};

export default function CategoryBar({ categories, activeCategoryId, onSelectCategory }) {
  return (
    <nav 
      aria-label="تصنيفات الأطباق"
      className="px-4 py-2.5 bg-brand-surface border-b border-brand-border overflow-x-auto no-scrollbar select-none"
    >
      <div className="flex items-center gap-2 min-w-max">
        {categories.map((cat) => {
          const isActive = cat.id === activeCategoryId;
          const IconComponent = CATEGORY_ICONS[cat.id] || UtensilsCrossed;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-150 active:scale-95 ${
                isActive
                  ? 'bg-brand-red text-white shadow-sm border border-brand-redDark'
                  : 'bg-brand-bg text-brand-muted hover:text-brand-text border border-brand-border hover:border-brand-red/30'
              }`}
            >
              <IconComponent className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
