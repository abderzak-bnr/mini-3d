import React from 'react';
import { Box, Plus, Sparkles, Flame, Clock } from 'lucide-react';

export default function ListView({ 
  items, 
  activeCategory, 
  onSelectAndSwitchTo3D, 
  onQuickAddToCart 
}) {
  const filteredItems = activeCategory === 'all' 
    ? items 
    : items.filter(item => item.categoryId === activeCategory);

  return (
    <div className="px-4 py-3 space-y-3 pb-24 select-none">
      <div className="flex items-center justify-between text-xs text-luxury-textMuted px-1">
        <span>عرض سريع لجميع الأطباق ({filteredItems.length})</span>
        <span className="text-[11px] text-luxury-gold">اضغط 3D للمعاينة التفاعلية</span>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group flex gap-3 p-3 bg-gradient-to-r from-luxury-card via-luxury-card to-luxury-cardMuted border border-luxury-border/90 hover:border-luxury-gold/50 rounded-3xl shadow-luxury-card transition-all duration-200"
          >
            {/* Thumbnail with 3D overlay trigger */}
            <div 
              onClick={() => onSelectAndSwitchTo3D(item)}
              className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-2xl overflow-hidden bg-luxury-bg border border-luxury-border cursor-pointer group-hover:scale-102 transition-transform duration-200"
            >
              <img
                src={item.poster}
                alt={item.name}
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-center p-1.5">
                <span className="flex items-center gap-1 text-[10px] font-bold text-luxury-gold bg-black/60 px-2 py-0.5 rounded-full border border-luxury-gold/40 backdrop-blur-xs">
                  <Box className="w-3 h-3" />
                  <span>3D</span>
                </span>
              </div>
            </div>

            {/* Info and Actions */}
            <div className="flex flex-col justify-between flex-1 min-w-0">
              <div>
                <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-luxury-goldMuted text-luxury-gold border border-luxury-gold/30">
                    {item.category}
                  </span>
                  {item.isChefSpecial && (
                    <span className="text-[10px] text-amber-400 font-medium flex items-center gap-0.5">
                      <Flame className="w-2.5 h-2.5" />
                      مميز
                    </span>
                  )}
                </div>

                <h3 
                  onClick={() => onSelectAndSwitchTo3D(item)}
                  className="text-sm sm:text-base font-bold text-luxury-text hover:text-luxury-gold transition-colors cursor-pointer truncate"
                >
                  {item.name}
                </h3>

                <p className="text-[11px] text-luxury-textMuted line-clamp-2 mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Price and Buttons */}
              <div className="flex items-center justify-between pt-2 border-t border-luxury-border/50 mt-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-sm sm:text-base font-extrabold text-luxury-gold">
                    {item.price.toLocaleString('fr-DZ')}
                  </span>
                  <span className="text-[10px] font-bold text-luxury-goldLight">
                    {item.currency}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onSelectAndSwitchTo3D(item)}
                    className="flex items-center gap-1 px-2.5 py-1.5 min-h-[44px] rounded-xl text-xs font-semibold bg-luxury-bg hover:bg-luxury-goldMuted border border-luxury-border hover:border-luxury-gold text-luxury-text hover:text-luxury-gold transition-all active:scale-95"
                    title="معاينة ثلاثية الأبعاد 360°"
                  >
                    <Box className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">معاينة 3D</span>
                  </button>

                  <button
                    onClick={() => onQuickAddToCart(item)}
                    className="flex items-center gap-1 px-3 py-1.5 min-h-[44px] rounded-xl text-xs font-bold bg-gradient-to-r from-luxury-gold to-luxury-goldLight text-luxury-bg shadow-gold-sm hover:opacity-95 active:scale-95 transition-all"
                    title="إضافة سريعة إلى السلة"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[3]" />
                    <span>إضافة</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
