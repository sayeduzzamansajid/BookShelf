
export default function ErrorMessage({
  title = "Something went wrong",
  message = "We couldn't load your books. Please check your connection and try again.",
  code,
  onRetry,
  onBack,
  fullScreen = false,
}) {
  return (
    <div
      role="alert"
      className={`flex items-center justify-center w-full bg-[#0A0A0A] text-neutral-100 ${fullScreen ? "min-h-screen" : "py-16 sm:py-24"
        }`}
    >
      <div className="relative bg-[#111111] border border-neutral-800 rounded-2xl shadow-lg px-6 sm:px-12 py-8 sm:py-10 flex flex-col items-center text-center max-w-md w-full overflow-hidden">
        {/* red side accent, same style as the dashboard stat cards */}
        <div className="absolute right-0 top-0 bottom-0 w-2 bg-[#DC2626]" />
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#DC2626]/10 rounded-full blur-3xl pointer-events-none" />

        {/* icon */}
        <div className="relative mb-5">
          <span className="absolute inset-0 rounded-2xl bg-[#DC2626]/30 animate-ping" />
          <div className="relative w-14 h-14 sm:w-16 sm:h-16 bg-neutral-900 border border-[#DC2626]/40 rounded-2xl flex items-center justify-center text-[#DC2626]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
              <path d="M12 9v4" />
              <path d="M12 17h.01" />
            </svg>
          </div>
        </div>

        {code && (
          <div className="inline-flex items-center px-3 py-1 mb-3 bg-[#DC2626]/10 text-[#DC2626] border border-[#DC2626]/30 text-xs font-mono-code font-bold rounded-md uppercase tracking-wider">
            Error {code}
          </div>
        )}

        <h2 className="font-display text-xl sm:text-2xl text-white uppercase tracking-tight">
          {title}
        </h2>
        <p className="mt-2 text-sm text-neutral-400 leading-relaxed">{message}</p>

        {(onRetry || onBack) && (
          <div className="mt-7 flex flex-col sm:flex-row items-stretch gap-3 w-full">
            {onRetry && (
              <button
                type="button"
                onClick={onRetry}
                className="flex-1 px-5 py-3 bg-[#0077BC] hover:bg-[#006097] text-white font-mono-code font-bold rounded-xl text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-colors min-h-11"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                  <path d="M21 3v5h-5" />
                  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                  <path d="M8 16H3v5" />
                </svg>
                Try Again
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
