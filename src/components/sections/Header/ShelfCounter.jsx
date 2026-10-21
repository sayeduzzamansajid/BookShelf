import { useShelf } from "../../../hooks/useShelf";

function ShelfCounter({ onPageToggle }) {
    const { shelfedBooks } = useShelf();
    return (
        <nav className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
                className="px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-neutral-800 text-white border border-neutral-700 flex items-center gap-1.5 sm:gap-2 hover:bg-neutral-700 transition-colors"
            >
                <svg className="w-4 h-4 text-[#0077BC]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                <span>Catalog</span>
            </a>
            <button
                onClick={() => onPageToggle("shelf")}>
                <a
                    className="relative px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-800 transition-all flex items-center gap-1.5 sm:gap-2"
                >
                    <svg className="w-4 h-4 text-[#009866]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" /></svg>
                    <span>Shelf</span>
                    <span className="reading-list-count inline-flex items-center justify-center px-2 py-0.5 text-xs font-mono-code font-bold bg-[#0077BC] text-white rounded-full transition-transform">
                        {shelfedBooks.length}
                    </span>
                </a>
            </button>
        </nav>
    );
}

export default ShelfCounter;