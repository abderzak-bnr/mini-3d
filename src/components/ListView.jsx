import React from 'react';
import { Plus, View, Sparkles, Clock } from 'lucide-react';

export default function ListView({ 
  items, 
  currency,
  onTriggerAR,
  onQuickAddToCart,
  arLoadingDishId
}) {
  return (
    <div className="px-4 py-3 space-y-3 pb-28 select-none">
      {items.length === 0 ? (
        <div className="py-16 text-center text-brand-muted">
          <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-brand-redLight flex items-center justify-center text-brand-red font-bold text-lg">
            !
          </div>
          <p className="font-bold text-sm">لا توجد أطباق متاحة حالياً</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {items.map((dish) => {
            const isArLoading = arLoadingDishId === dish.id;

            return (
              <article
                key={dish.id}
                className="bg-white border border-brand-border hover:border-brand-red/40 rounded-2xl p-3 shadow-card hover:shadow-card-hover transition-all duration-150"
              >
                <div className="flex gap-3">
                  {/* Meal Thumbnail */}
                  <div 
                    onClick={() => onTriggerAR(dish)}
                    role="button"
                    tabIndex={0}
                    className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-xl overflow-hidden bg-brand-bg border border-brand-border cursor-pointer group"
                    title="انقر للمعاينة بالواقع المعزز AR"
                  >
                    <img
                      src={dish.poster}
                      alt={dish.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />

                    {/* Badge */}
                    {dish.badge && (
                      <span className="absolute top-1.5 right-1.5 text-[9px] font-extrabold px-1.5 py-0.5 rounded-md bg-white/95 text-brand-red border border-brand-redBorder shadow-xs">
                        {dish.badge}
                      </span>
                    )}
                  </div>

                  {/* Meal Info and Action Row */}
                  <div className="flex flex-col justify-between flex-1 min-w-0">
                    <div>
                      <h3 
                        onClick={() => onTriggerAR(dish)}
                        className="font-extrabold text-sm sm:text-base text-brand-text truncate cursor-pointer hover:text-brand-red transition-colors leading-snug"
                      >
                        {dish.name}
                      </h3>

                      <p className="text-xs text-brand-muted line-clamp-2 mt-1 leading-relaxed">
                        {dish.description}
                      </p>

                      <div className="flex items-center gap-2 mt-1 text-[11px] text-brand-muted">
                        <span>{dish.prepTime}</span>
                        <span>•</span>
                        <span>{dish.calories}</span>
                      </div>
                    </div>

                    {/* Bottom Action Row: Price + AR Button + Add Button */}
                    <div className="flex items-center justify-between gap-1.5 pt-2 mt-1.5 border-t border-brand-borderLight">
                      {/* Price (Never clips, whitespace-nowrap) */}
                      <div className="flex items-baseline gap-0.5 shrink-0">
                        <span className="font-black text-sm sm:text-base text-brand-text whitespace-nowrap">
                          {dish.price.toLocaleString('fr-DZ')}
                        </span>
                        <span className="text-[10px] font-bold text-brand-muted">
                          {currency}
                        </span>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-1.5 shrink-0">
                        {/* Direct 1-Tap AR Camera Launch */}
                        <button
                          onClick={() => onTriggerAR(dish)}
                          disabled={isArLoading}
                          className={`flex items-center gap-1 px-2.5 py-1.5 min-h-[40px] rounded-xl text-xs font-bold transition-all active:scale-95 border ${
                            isArLoading
                              ? 'bg-red-100 text-brand-red border-red-300'
                              : 'bg-brand-redLight text-brand-red hover:bg-brand-red hover:text-white border-brand-redBorder'
                          }`}
                          title="عرض فوري على طاولتك بالواقع المعزز AR"
                        >
                          {isArLoading ? (
                            <div className="w-3.5 h-3.5 border-2 border-brand-red border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <View className="w-3.5 h-3.5 stroke-[2.5]" />
                          )}
                          <span>AR</span>
                        </button>

                        {/* Direct Add to Cart Button */}
                        <button
                          onClick={() => onQuickAddToCart(dish)}
                          className="flex items-center gap-1 px-3 py-1.5 min-h-[40px] rounded-xl text-xs font-black text-white bg-brand-red hover:bg-brand-redDark shadow-sm active:scale-95 transition-all"
                          title="إضافة إلى السلة"
                        >
                          <Plus className="w-3.5 h-3.5 stroke-[3]" />
                          <span>إضافة</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
