interface AppLauncherProps {
  restaurantCount: number;
  dishCount: number;
  onLaunch: () => void;
}

export function AppLauncher({
  restaurantCount,
  dishCount,
  onLaunch,
}: AppLauncherProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF9F7] px-4 py-12 text-center">
      <div className="max-w-sm w-full flex flex-col items-center">
        {/* Swiggy-style Clickable App Icon Tile */}
        <button
          type="button"
          onClick={onLaunch}
          aria-label="Open Food Delivery App"
          className="group relative flex h-32 w-32 items-center justify-center rounded-[30px] bg-gradient-to-br from-[#F46B25] to-[#E84A27] shadow-[0_18px_40px_-12px_rgba(232,74,39,0.55)] transition-all duration-200 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_24px_48px_-12px_rgba(232,74,39,0.65)] active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#171614]"
        >
          {/* Bespoke Swiggy-inspired Location Pin + Bowl Emblem */}
          <svg
            viewBox="0 0 80 80"
            className="h-16 w-16 text-white transition-transform duration-200 group-hover:scale-105"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M40 10C26.745 10 16 20.745 16 34C16 49.5 34.8 66.2 38.6 69.4C39.4 70.1 40.6 70.1 41.4 69.4C45.2 66.2 64 49.5 64 34C64 20.745 53.255 10 40 10Z"
              fill="currentColor"
            />
            <path
              d="M28 33.5H52C52 40.1 46.6 45.5 40 45.5C33.4 45.5 28 40.1 28 33.5Z"
              fill="#E84A27"
            />
            <path
              d="M34 24.5V29.5M40 22.5V29.5M46 24.5V29.5"
              stroke="#E84A27"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <h1 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#171614]">
          Food Delivery
        </h1>
        <p className="mt-1.5 text-sm text-[#6B6661]">
          Tap the app icon above to open Food Delivery
        </p>

        <button
          type="button"
          onClick={onLaunch}
          className="mt-6 rounded-lg bg-[#E84A27] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#CF3D1D] transition-colors cursor-pointer"
        >
          Open App
        </button>

        <p className="mt-5 text-xs text-[#6B6661] tabular-nums">
          Express Delivery
          <span className="mx-1.5" aria-hidden="true">·</span>
          {restaurantCount || 14} Restaurants
          <span className="mx-1.5" aria-hidden="true">·</span>
          {dishCount || 72} Dishes
        </p>
      </div>
    </div>
  );
}
