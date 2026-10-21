// NotFound.jsx — BookShelf 404 / empty-result state
// Use as a route fallback (path="*") or for "no books found" (set variant="search").

export default function NotFound({
  variant = "search", // "page" | "search"
  title,
  message,
  query,
  onBack,
  onReset,
  fullScreen = false,
}) {
  const isSearch = variant === "search";

  const heading = title ?? (isSearch ? "No books found" : "Page not found");
  const text =
    message ??
    (isSearch
      ? "We couldn't find any books matching your search. Try a different title, author, or genre."
      : "The page you're looking for doesn't exist or has been moved off the shelf.");

  return (
    <div
      role="status"
      className={`flex items-center justify-center w-full bg-[#0A0A0A] text-neutral-100 ${fullScreen ? "min-h-screen" : "py-16 sm:py-24"
        }`}
    >
      <div className="relative bg-[#111111] border border-neutral-800 rounded-2xl shadow-lg px-6 sm:px-12 py-8 sm:py-10 flex flex-col items-center text-center max-w-md w-full overflow-hidden">
        {/* amber side accent (matches the "Currently Reading" stat card) */}
        <div className="absolute right-0 top-0 bottom-0 w-2 bg-[#D97706]" />
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#0077BC]/15 rounded-full blur-3xl pointer-events-none" />

        {/* big 404 or search icon */}
        {isSearch ? (
          <div className="w-14 h-14 sm:w-16 sm:h-16 mb-5 bg-neutral-900 border border-neutral-800 rounded-2xl flex items-center justify-center text-[#D97706]">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
              <path d="M8 11h6" />
            </svg>
          </div>
        ) : (
          <p className="font-display text-6xl sm:text-7xl tracking-tight mb-3 text-transparent bg-clip-text bg-linear-to-r from-[#0077BC] via-[#38BDF8] to-[#009866]">
            404
          </p>
        )}

        <div className="inline-flex items-center px-3 py-1 mb-3 bg-[#D97706]/10 text-[#D97706] border border-[#D97706]/30 text-xs font-mono-code font-bold rounded-md uppercase tracking-wider">
          {isSearch ? "No results" : "Not found"}
        </div>

        <h2 className="font-display text-xl sm:text-2xl text-white uppercase tracking-tight">
          {heading}
        </h2>
        <p className="mt-2 text-sm text-neutral-400 leading-relaxed">{text}</p>

        {isSearch && query && (
          <p className="mt-3 text-xs font-mono-code font-bold text-neutral-500 break-all">
            Searched for: <span className="text-[#0077BC]">"{query}"</span>
          </p>
        )}

        {(onBack || onReset) && (
          <div className="mt-7 flex flex-col sm:flex-row items-stretch gap-3 w-full">
            {onReset && (
              <button
                type="button"
                onClick={onReset}
                className="flex-1 px-5 py-3 bg-[#0077BC] hover:bg-[#006097] text-white font-mono-code font-bold rounded-xl text-xs uppercase tracking-wider shadow-lg transition-colors min-h-11"
              >
                Clear Search
              </button>
            )}
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="flex-1 px-5 py-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white font-mono-code font-bold rounded-xl text-xs uppercase tracking-wider transition-colors min-h-11"
              >
                ← Back to Catalog
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
