import React from 'react';

export default function CategoryBar({ categories, activeCategoryId, onSelectCategory }) {
  return (
    <nav 
      aria-label="تصنيفات الأطباق"
      className="px-4 py-2 bg-brand-surface border-b border-brand-border overflow-x-auto no-scrollbar select-none"
    >
      <div className="flex items-center gap-2 min-w-max">
        {categories.map((cat) => {
          const isActive = cat.id === activeCategoryId;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 min-h-[44px] rounded-xl text-xs sm:text-sm font-extrabold transition-all duration-150 active:scale-95 ${
                isActive
                  ? 'bg-brand-red text-white shadow-sm border border-brand-redDark'
                  : 'bg-brand-bg text-brand-muted hover:text-brand-text border border-brand-border'
              }`}
            >
              <span className="text-base">{cat.icon}</span>
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
