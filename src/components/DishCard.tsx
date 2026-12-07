import { ArrowRight, Clock, Minus, Plus, Star, X } from 'lucide-react';
import { useState } from 'react';
import type { MenuItem } from '../types';
import { DietaryIndicator, FoodVisual } from './FoodVisual';

interface DishCardProps {
  item: MenuItem;
  restaurantName: string;
  quantity: number;
  onAdd: (item: MenuItem, restaurantName: string) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onOpenRestaurant?: (restaurantId: string) => void;
}

export function DishCard({
  item,
  restaurantName,
  quantity,
  onAdd,
  onUpdateQty,
  onOpenRestaurant,
}: DishCardProps) {
  const [detailOpen, setDetailOpen] = useState(false);

  return (
    <>
      <article
        role="button"
        tabIndex={0}
        onClick={() => setDetailOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setDetailOpen(true);
          }
        }}
        aria-label={`Open ${item.name} details`}
        className="group flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84A27]"
      >
        <div className="aspect-[16/10] w-full overflow-hidden">
          <FoodVisual
            imageUrl={item.imageUrl}
            artworkKey={item.artworkKey}
            alt={item.name}
            className="h-full w-full"
          />
        </div>

        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-[#6B6661]">
              <div className="flex items-center gap-2">
                <DietaryIndicator isVeg={item.isVeg} />
                {item.isPopular && (
                  <span className="inline-flex items-center gap-0.5 font-semibold text-[#D97706]">
                    <Star
                      className="h-3 w-3 fill-[#D97706] text-[#D97706]"
                      aria-hidden="true"
                    />
                    Bestseller
                  </span>
                )}
              </div>
              <span className="truncate">{item.category}</span>
            </div>

            <h3 className="mt-2 truncate font-display text-base font-semibold text-[#171614] leading-snug group-hover:text-[#E84A27] transition-colors">
              {item.name}
            </h3>

            {onOpenRestaurant ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenRestaurant(item.restaurantId);
                }}
                className="mt-0.5 text-left text-xs font-medium text-[#6B6661] hover:text-[#E84A27] transition-colors cursor-pointer"
              >
                {restaurantName}
              </button>
            ) : (
              <p className="mt-0.5 text-xs font-medium text-[#6B6661]">
                {restaurantName}
              </p>
            )}

            <p className="mt-2 line-clamp-2 text-sm text-[#6B6661] leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
            <div>
              <span className="text-base font-semibold text-[#171614] tabular-nums">
                ₹{item.price.toFixed(0)}
              </span>
              <span className="ml-2 text-xs text-[#6B6661] tabular-nums">
                {item.prepMinutes} min
              </span>
            </div>

            {!item.isAvailable ? (
              <span className="text-xs font-medium text-[#6B6661]">
                Unavailable
              </span>
            ) : quantity === 0 ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAdd(item, restaurantName);
                }}
                className="rounded-lg border border-stone-200 bg-white px-5 py-1.5 text-sm font-bold uppercase tracking-wide text-[#15803D] shadow-xs hover:border-[#15803D] hover:bg-[#15803D] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
              >
                Add
              </button>
            ) : (
              <div
                className="inline-flex items-center rounded-lg bg-[#15803D] text-white shadow-xs"
                role="group"
                aria-label={`Quantity for ${item.name}`}
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpdateQty(item.id, -1);
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-l-lg hover:bg-[#116932] transition-colors cursor-pointer"
                  aria-label={`Decrease quantity of ${item.name}`}
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="w-7 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpdateQty(item.id, 1);
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-r-lg hover:bg-[#116932] transition-colors cursor-pointer"
                  aria-label={`Increase quantity of ${item.name}`}
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </article>

      {detailOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-label={item.name}
          onClick={() => setDetailOpen(false)}
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full">
              <FoodVisual
                imageUrl={item.imageUrl}
                artworkKey={item.artworkKey}
                alt={item.name}
                className="h-full w-full"
              />
              <button
                type="button"
                onClick={() => setDetailOpen(false)}
                aria-label="Close dish details"
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#171614] shadow-sm hover:bg-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between gap-2 text-xs text-[#6B6661]">
                <div className="flex items-center gap-2">
                  <DietaryIndicator isVeg={item.isVeg} />
                  {item.isPopular && (
                    <span className="inline-flex items-center gap-0.5 font-semibold text-[#D97706]">
                      <Star
                        className="h-3 w-3 fill-[#D97706] text-[#D97706]"
                        aria-hidden="true"
                      />
                      Bestseller
                    </span>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {item.prepMinutes} mins
                </span>
              </div>

              <h3 className="mt-2 font-display text-xl font-bold text-[#171614]">
                {item.name}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-[#E84A27]">
                {restaurantName} · {item.category}
              </p>
              <p className="mt-3 text-sm text-[#6B6661] leading-relaxed">
                {item.description}
              </p>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-stone-200 pt-4">
                <span className="font-display text-xl font-bold text-[#171614] tabular-nums">
                  ₹{item.price.toFixed(0)}
                </span>

                {!item.isAvailable ? (
                  <span className="text-xs font-medium text-[#6B6661]">
                    Currently unavailable
                  </span>
                ) : quantity === 0 ? (
                  <button
                    type="button"
                    onClick={() => onAdd(item, restaurantName)}
                    className="rounded-lg bg-[#15803D] px-6 py-2 text-sm font-bold text-white hover:bg-[#116932] transition-colors cursor-pointer"
                  >
                    Add to Cart
                  </button>
                ) : (
                  <div className="inline-flex items-center rounded-lg bg-[#15803D] text-white">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, -1)}
                      className="flex h-9 w-9 items-center justify-center rounded-l-lg hover:bg-[#116932] cursor-pointer"
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, 1)}
                      className="flex h-9 w-9 items-center justify-center rounded-r-lg hover:bg-[#116932] cursor-pointer"
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              {onOpenRestaurant && (
                <button
                  type="button"
                  onClick={() => {
                    setDetailOpen(false);
                    onOpenRestaurant(item.restaurantId);
                  }}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-stone-200 bg-[#FAF9F7] px-4 py-2 text-xs font-semibold text-[#171614] hover:border-[#E84A27] hover:text-[#E84A27] transition-colors cursor-pointer"
                >
                  Open {restaurantName} Full Menu
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
