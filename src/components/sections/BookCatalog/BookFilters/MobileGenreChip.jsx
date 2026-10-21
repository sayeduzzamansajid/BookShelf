import { useState } from 'react';
import { useBooks } from '../../../../hooks/useBooks';
import GenreCard from './Filter/GenreCard';

function MobileGenreChip({ genres }) {
    const { allBooks, selectedGenre, setSelectedRating, selectedRating, resetFilters } = useBooks();

    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    const activeGenreClass = 'bg-[#0077BC] text-white border-[#0077BC]';
    const inactiveGenreClass = 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700';
    const totalBooks = allBooks.length;
    return (
        <div className="lg:hidden mb-6">
            <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-mono-code font-bold text-neutral-400 uppercase tracking-wider">
                    Filter by Genre
                </span>
                <button
                    id="btn-toggle-mobile-filters"
                    type="button"
                    onClick={() => setMobileFiltersOpen(v => !v)}
                    className="text-xs font-mono-code font-bold text-[#0077BC] hover:text-white flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-neutral-900 border border-neutral-800 cursor-pointer transition-colors"
                >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" strokeWidth="2.5" />
                    </svg>
                    <span id="mobile-filter-btn-text">{mobileFiltersOpen ? 'Close Filters' : 'Filters & Rating'}</span>
                </button>
            </div>

            {/* <!-- Horizontal Scrollable Genre Pills --> */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
                <button data-genre="all"
                    className={`filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer min-h-10 ${selectedGenre === 'all' ? activeGenreClass : inactiveGenreClass
                        }`}
                >
                    All ({totalBooks})
                </button>
                {
                    genres.map(genre => <GenreCard key={genre} genre={genre} />)
                }
            </div>
            {/* Mobile expanded filter panel */}
            {mobileFiltersOpen && (
                <div className="mt-4 bg-[#111111] border border-neutral-800 rounded-2xl p-4">
                    <div className="mb-4">
                        <label className="font-mono-code text-xs uppercase font-bold text-neutral-400 tracking-wider block mb-3">
                            Minimum Rating
                        </label>
                        <div className="space-y-2">
                            {[
                                { value: 'any', label: 'Any Rating', display: 'All' },
                                { value: '4.8', display: '4.8+ Stars' },
                                { value: '4.6', display: '4.6+ Stars' },
                            ].map(opt => (
                                <button
                                    key={opt.value}
                                    onClick={() => setSelectedRating(opt.value)}
                                    className={`w-full text-left px-3.5 py-2 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer flex items-center justify-between ${selectedRating === opt.value
                                        ? 'bg-[#0077BC] text-white border-[#0077BC]'
                                        : 'bg-neutral-900 text-neutral-300 border-neutral-800'
                                        }`}
                                >
                                    <span>{opt.label || `★ ${opt.value}+`}</span>
                                    <span>{opt.display}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                    <button
                        onClick={resetFilters}
                        className="text-xs font-mono-code font-bold text-[#DC2626] hover:text-red-400 transition-colors cursor-pointer"
                    >
                        Reset All Filters
                    </button>
                </div>
            )}
        </div>
    );
}

export default MobileGenreChip;