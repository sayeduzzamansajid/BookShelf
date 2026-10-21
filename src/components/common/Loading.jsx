// Loading.jsx — BookShelf loading states (spinner + skeleton grid)
// Theme: #0A0A0A bg, #111111 cards, neutral-800 borders, #0077BC primary, #009866 accent
// Fonts: font-display (Archivo Black), font-mono-code (JetBrains Mono)

export default function Loading({
  message = "Loading your Books",
  subMessage = "Fetching books, hang tight...",
  fullScreen = false,
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-center justify-center w-full bg-[#0A0A0A] text-neutral-100 ${fullScreen ? "min-h-screen" : "py-16 sm:py-24"
        }`}
    >
      <div className="relative bg-[#111111] border border-neutral-800 rounded-2xl shadow-lg px-8 sm:px-12 py-8 sm:py-10 flex flex-col items-center text-center overflow-hidden">
        {/* top accent bar */}
        <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-[#0077BC] via-[#38BDF8] to-[#009866]" />
        {/* soft glow */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#0077BC]/15 rounded-full blur-3xl pointer-events-none" />

        {/* spinner */}
        <div className="relative w-16 h-16 sm:w-20 sm:h-20 mb-6">
          <div className="absolute inset-0 rounded-full border-4 border-neutral-800" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#0077BC] border-r-[#009866] animate-spin" />
          <div className="absolute inset-3 sm:inset-4 bg-[#0077BC] rounded-xl flex items-center justify-center text-white shadow-lg shadow-[#0077BC]/30 animate-pulse">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
            </svg>
          </div>
        </div>

        <p className="font-display text-lg sm:text-xl text-white uppercase tracking-tight">
          {message}
          <span className="text-[#0077BC]">...</span>
        </p>
        <p className="mt-1.5 text-[11px] sm:text-xs font-mono-code font-bold text-[#009866] uppercase tracking-widest">
          {subMessage}
        </p>

        {/* progress shimmer */}
        <div className="mt-6 w-48 h-1.5 bg-neutral-800 rounded-full overflow-hidden">
          <div className="h-full w-1/3 bg-[#0077BC] rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  );
}

// Skeleton placeholder for the book catalog grid
export function BookCardSkeleton() {
  return (
    <div className="bg-[#111111] rounded-2xl border border-neutral-800 p-4 animate-pulse">
      <div className="aspect-3/4 w-full bg-neutral-900 rounded-xl border border-neutral-800 mb-4" />
      <div className="h-3 w-16 bg-[#0077BC]/20 rounded-md mb-3" />
      <div className="h-4 w-4/5 bg-neutral-800 rounded mb-2" />
      <div className="h-3 w-1/2 bg-neutral-800 rounded mb-5" />
      <div className="h-10 w-full bg-neutral-900 border border-neutral-800 rounded-xl" />
    </div>
  );
}

export function BookGridSkeleton({ count = 8 }) {
  return (
    <div
      role="status"
      aria-label="Loading books"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
    >
      {Array.from({ length: count }).map((_, i) => (
        <BookCardSkeleton key={i} />
      ))}
    </div>
  );
}
