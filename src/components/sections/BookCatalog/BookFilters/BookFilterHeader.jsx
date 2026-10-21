import { useBooks } from "../../../../hooks/useBooks";

function BookFilterHeader() {
    const {resetFilters} =useBooks();
    return (
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-neutral-800">
            <div className="flex items-center gap-2 text-white">
                <svg className="w-5 h-5 text-[#0077BC]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" strokeWidth="2.5" />
                </svg>
                <h2 className="font-display text-base tracking-wide uppercase">Filters</h2>
            </div>
            <button
            onClick={resetFilters}
                id="btn-reset-filters"
                className="text-xs font-mono-code font-bold text-neutral-400 hover:text-[#DC2626] transition-colors cursor-pointer"
            >
                Reset All
            </button>
        </div>
    );
}

export default BookFilterHeader;