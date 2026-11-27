import React from 'react';
import { Box, Plus, Flame, Sparkles, View, ArrowLeft } from 'lucide-react';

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
      {/* Category Header Note */}
      <div className="flex items-center justify-between text-xs text-luxury-textMuted px-1">
        <span className="font-medium">قائمة الأطباق السريعة ({filteredItems.length})</span>
        <span className="flex items-center gap-1 text-[11px] text-luxury-gold font-bold">
          <Sparkles className="w-3 h-3 text-luxury-gold" />
          <span>تصفح فوري خفيف على البيانات</span>
        </span>
      </div>

      {/* Dishes Cards Grid */}
      <div className="grid grid-cols-1 gap-3.5">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="group flex gap-3 p-3.5 bg-gradient-to-r from-luxury-card via-luxury-card to-luxury-cardMuted border border-luxury-border/90 hover:border-luxury-gold/60 rounded-3xl shadow-luxury-card transition-all duration-200"
          >
            {/* Fast Preview Image with High-Contrast 3D & AR Trigger Overlay */}
            <div 
              onClick={() => onSelectAndSwitchTo3D(item)}
              role="button"
              tabIndex={0}
              aria-label={`معاينة ${item.name} ثلاثية الأبعاد بالواقع المعزز`}
              className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-2xl overflow-hidden bg-luxury-bg border border-luxury-border hover:border-luxury-gold cursor-pointer transition-all duration-200 group-hover:shadow-gold-sm"
            >
              <img
                src={item.poster}
                alt={item.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-between p-2">
                <span className="self-end flex items-center gap-1 text-[10px] font-black text-luxury-bg bg-luxury-gold px-2 py-0.5 rounded-full shadow-md">
                  <Box className="w-3 h-3 stroke-[2.5]" />
                  <span>3D</span>
                </span>

                <span className="flex items-center justify-center gap-1 text-[10px] font-bold text-luxury-goldLight bg-black/70 backdrop-blur-xs py-1 px-1.5 rounded-xl border border-luxury-gold/40">
                  <View className="w-3 h-3 text-luxury-gold" />
                  <span>عرض 3D و AR</span>
                </span>
              </div>
            </div>

            {/* Dish Info and Actions */}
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
                  {item.realDimensions && (
                    <span className="text-[10px] text-luxury-textMuted bg-luxury-bg/80 px-1.5 py-0.5 rounded-md border border-luxury-border/50">
                      {item.realDimensions}
                    </span>
                  )}
                </div>

                <h3 
                  onClick={() => onSelectAndSwitchTo3D(item)}
                  className="text-sm sm:text-base font-extrabold text-luxury-text hover:text-luxury-gold transition-colors cursor-pointer truncate"
                >
                  {item.name}
                </h3>

                <p className="text-[11px] text-luxury-textMuted line-clamp-2 mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Price and Buttons */}
              <div className="flex items-center justify-between pt-2 border-t border-luxury-border/60 mt-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-base sm:text-lg font-black text-luxury-gold">
                    {item.price.toLocaleString('fr-DZ')}
                  </span>
                  <span className="text-[11px] font-bold text-luxury-goldLight">
                    {item.currency}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* High-Contrast 3D & AR Button */}
                  <button
                    onClick={() => onSelectAndSwitchTo3D(item)}
                    className="flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-xl text-xs font-bold bg-luxury-card hover:bg-luxury-gold/15 border-2 border-luxury-gold text-luxury-gold hover:text-luxury-goldLight transition-all active:scale-95 shadow-gold-sm"
                    title="معاينة تفاعلية 3D وبالواقع المعزز AR"
                  >
                    <Box className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>معاينة 3D</span>
                  </button>

                  {/* Direct Add to Cart Button */}
                  <button
                    onClick={() => onQuickAddToCart(item)}
                    className="flex items-center gap-1 px-3.5 py-2 min-h-[44px] rounded-xl text-xs font-extrabold bg-gradient-to-r from-luxury-gold to-luxury-goldLight text-luxury-bg shadow-gold-sm hover:opacity-95 active:scale-95 transition-all"
                    title="إضافة سريعة إلى السلة"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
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
