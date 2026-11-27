import React from 'react';

export default function CategoryBar({ categories, activeCategoryId, onSelectCategory }) {
  return (
    <nav 
      aria-label="أقسام القائمة"
      className="px-4 py-2.5 bg-luxury-bg/95 border-b border-luxury-border/60 overflow-x-auto no-scrollbar select-none"
    >
      <div className="flex items-center gap-2 min-w-max">
        {categories.map((cat) => {
          const isActive = cat.id === activeCategoryId;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 min-h-[48px] rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95 ${
                isActive
                  ? 'bg-gradient-to-r from-luxury-goldDark/30 via-luxury-gold/20 to-luxury-goldLight/30 border border-luxury-gold text-luxury-gold shadow-gold-sm'
                  : 'bg-luxury-card/90 border border-luxury-border text-luxury-textMuted hover:text-luxury-text hover:border-luxury-borderLight'
              }`}
            >
              <span className="text-base">{cat.icon}</span>
              <span>{cat.name}</span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold animate-pulse"></span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
