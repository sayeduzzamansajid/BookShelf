import React from 'react';

function Main(props) {
    return (
        <main id="books-catalog" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full scroll-mt-20">

            {/* <!-- Mobile Quick Filter Chips & Drawer Toggle (Visible only on < lg screens) --> */}
            <div className="lg:hidden mb-6">
                <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-mono-code font-bold text-neutral-400 uppercase tracking-wider">
                        Filter by Genre
                    </span>
                    <button
                        id="btn-toggle-mobile-filters"
                        type="button"
                        className="text-xs font-mono-code font-bold text-[#0077BC] hover:text-white flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-neutral-900 border border-neutral-800 cursor-pointer transition-colors"
                    >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" stroke-width="2.5" /></svg>
                        <span id="mobile-filter-btn-text">Filters & Rating</span>
                    </button>
                </div>

                {/* <!-- Horizontal Scrollable Genre Pills --> */}
                <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
                    <button data-genre="all" className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-[#0077BC] text-white border-[#0077BC] min-h-[40px]">
                        All (50)
                    </button>
                    <button data-genre="Tech" className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 min-h-[40px]">
                        Tech
                    </button>
                    <button data-genre="Productivity" className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 min-h-[40px]">
                        Productivity
                    </button>
                    <button data-genre="Sci-Fi" className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 min-h-[40px]">
                        Sci-Fi
                    </button>
                    <button data-genre="History" className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 min-h-[40px]">
                        History
                    </button>
                    <button data-genre="Business" className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 min-h-[40px]">
                        Business
                    </button>
                    <button data-genre="Psychology" className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 min-h-[40px]">
                        Psychology
                    </button>
                    <button data-genre="Philosophy" className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 min-h-[40px]">
                        Philosophy
                    </button>
                    <button data-genre="Fiction" className="filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 min-h-[40px]">
                        Fiction
                    </button>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 items-start">

                {/* <!-- Sidebar Filters Section (Hidden on mobile by default to avoid pushing catalog down, toggleable) --> */}
                <aside id="sidebar-filters" className="hidden lg:block w-full lg:w-72 bg-[#111111] border border-neutral-800 rounded-2xl p-6 shadow-xl flex-shrink-0 lg:sticky lg:top-28 transition-all">

                    <div className="flex items-center justify-between pb-4 mb-6 border-b border-neutral-800">
                        <div className="flex items-center gap-2 text-white">
                            <svg className="w-5 h-5 text-[#0077BC]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" stroke-width="2.5" />
                            </svg>
                            <h2 className="font-display text-base tracking-wide uppercase">Filters</h2>
                        </div>
                        <button
                            id="btn-reset-filters"
                            className="text-xs font-mono-code font-bold text-neutral-400 hover:text-[#DC2626] transition-colors cursor-pointer"
                        >
                            Reset All
                        </button>
                    </div>

                    {/* <!-- Filter by Category / Genre (All 8 Categories) --> */}
                    <div className="mb-6">
                        <label className="font-mono-code text-xs uppercase font-bold text-neutral-400 tracking-wider block mb-3">
                            Category / Genre
                        </label>
                        <div className="flex flex-wrap gap-2" id="genre-filter-group">
                            <button
                                data-genre="all"
                                className="filter-genre px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer bg-[#0077BC] text-white border-[#0077BC]"
                            >
                                All Genres
                            </button>
                            <button
                                data-genre="Tech"
                                className="filter-genre px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                            >
                                Tech
                            </button>
                            <button
                                data-genre="Productivity"
                                className="filter-genre px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                            >
                                Productivity
                            </button>
                            <button
                                data-genre="Sci-Fi"
                                className="filter-genre px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                            >
                                Sci-Fi
                            </button>
                            <button
                                data-genre="History"
                                className="filter-genre px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                            >
                                History
                            </button>
                            <button
                                data-genre="Business"
                                className="filter-genre px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                            >
                                Business
                            </button>
                            <button
                                data-genre="Psychology"
                                className="filter-genre px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                            >
                                Psychology
                            </button>
                            <button
                                data-genre="Philosophy"
                                className="filter-genre px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                            >
                                Philosophy
                            </button>
                            <button
                                data-genre="Fiction"
                                className="filter-genre px-3.5 py-1.5 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                            >
                                Fiction
                            </button>
                        </div>
                    </div>

                    {/* <!-- Filter by Rating --> */}
                    <div className="mb-6">
                        <label className="font-mono-code text-xs uppercase font-bold text-neutral-400 tracking-wider block mb-3">
                            Minimum Rating
                        </label>
                        <div className="space-y-2">
                            <button
                                data-rating="0"
                                className="filter-rating w-full text-left px-3.5 py-2 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer flex items-center justify-between bg-[#0077BC] text-white border-[#0077BC]"
                            >
                                <span>Any Rating</span>
                                <span>All</span>
                            </button>
                            <button
                                data-rating="4.8"
                                className="filter-rating w-full text-left px-3.5 py-2 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer flex items-center justify-between bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                            >
                                <span className="flex items-center gap-1 text-amber-400">★ ★ ★ ★ ★</span>
                                <span>4.8+ Stars</span>
                            </button>
                            <button
                                data-rating="4.6"
                                className="filter-rating w-full text-left px-3.5 py-2 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer flex items-center justify-between bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                            >
                                <span className="flex items-center gap-1 text-amber-400">★ ★ ★ ★ ☆</span>
                                <span>4.6+ Stars</span>
                            </button>
                        </div>
                    </div>

                    {/* <!-- Helper Note --> */}
                    <div className="p-4 bg-neutral-900/60 rounded-xl border border-neutral-800/80 text-[11px] text-neutral-400 leading-relaxed font-mono-code">
                        <span className="text-[#009866] font-bold">PRO TIP:</span> Click "Add to Shelf" to organize your reading backlog.
                    </div>

                </aside>

                {/* <!-- Main Book Catalog Area --> */}
                <section className="flex-1 w-full">

                    {/* <!-- Controls Header (Total Count & Sorting Dropdown) --> */}
                    <div className="bg-[#111111] border border-neutral-800 rounded-2xl p-4 sm:p-5 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                        <div className="flex items-center gap-3">
                            <span id="books-count" className="font-display text-sm sm:text-base text-white tracking-wide uppercase">
                                50 Books available
                            </span>
                        </div>

                        {/* <!-- Client Side Sorting Control (Requirement: Newest, Oldest, Rating) --> */}
                        <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
                            <label for="sort-select" className="text-xs font-mono-code uppercase font-bold text-neutral-400 shrink-0">Sort By:</label>
                            <div className="relative flex-1 sm:flex-initial">
                                <select
                                    id="sort-select"
                                    className="w-full sm:w-auto appearance-none bg-neutral-900 border border-neutral-700 text-white text-xs font-mono-code font-bold rounded-xl pl-3.5 pr-8 py-2.5 focus:outline-none focus:border-[#0077BC] cursor-pointer min-h-[44px]"
                                >
                                    <option value="newest">Newest First</option>
                                    <option value="oldest">Oldest First</option>
                                    <option value="rating">Top Rated</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-neutral-400">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7" /></svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* <!-- Book Cards Grid --> */}
                    <div id="books-grid" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
                        {/* <!-- Book Card 1: Clean Code --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container --> */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-1.svg"
                                    alt="Clean Code Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    Tech
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.8
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2024</span>
                                    <span className="text-[#009866] font-bold">$34.99</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    Clean Code
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Sumit Saha</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    A handbook of agile software craftsmanship for building clean, maintainable, and elegant code.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="1"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-neutral-800 hover:bg-[#DC2626] text-white border border-neutral-700 hover:border-red-600"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg> Remove from Shelf
                                </button>
                            </div>
                        </article>

                        {/* <!-- Book Card 2: Atomic Habits --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container --> */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-2.svg"
                                    alt="Atomic Habits Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    Productivity
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.9
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2023</span>
                                    <span className="text-[#009866] font-bold">$27.00</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    Atomic Habits
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Saad Hasan</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    An easy and proven way to build good habits and break bad ones through tiny, compound changes.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="2"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-neutral-800 hover:bg-[#DC2626] text-white border border-neutral-700 hover:border-red-600"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg> Remove from Shelf
                                </button>
                            </div>
                        </article>

                        {/* <!-- Book Card 3: The Pragmatic Programmer --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container --> */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-3.svg"
                                    alt="The Pragmatic Programmer Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    Tech
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.7
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2022</span>
                                    <span className="text-[#009866] font-bold">$39.50</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    The Pragmatic Programmer
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Akash Ahmed</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    Your journey to mastery: core pragmatic philosophy and software coding craftsmanship.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="3"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-neutral-800 hover:bg-[#DC2626] text-white border border-neutral-700 hover:border-red-600"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg> Remove from Shelf
                                </button>
                            </div>
                        </article>

                        {/* <!-- Book Card 4: Dune --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container --> */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-4.svg"
                                    alt="Dune Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    Sci-Fi
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.6
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2021</span>
                                    <span className="text-[#009866] font-bold">$21.99</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    Dune
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Rafe Uddaraj</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    Set on the desert planet Arrakis, Dune is the epic story of Paul Atreides, destiny, and planetary ecology.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="4"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-neutral-800 hover:bg-[#DC2626] text-white border border-neutral-700 hover:border-red-600"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg> Remove from Shelf
                                </button>
                            </div>
                        </article>

                        {/* <!-- Book Card 5: Deep Work --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container --> */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-5.svg"
                                    alt="Deep Work Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    Productivity
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.5
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2020</span>
                                    <span className="text-[#009866] font-bold">$24.50</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    Deep Work
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Md Salahuddin</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    Rules for focused success in a distracted world. Master difficult cognitive challenges quickly.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="5"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-[#0077BC] hover:bg-[#006097] text-white shadow-md hover:shadow-[#0077BC]/30"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg> Add to Shelf
                                </button>
                            </div>
                        </article>

                        {/* <!-- Book Card 6: Sapiens: A Brief History --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container --> */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-6.svg"
                                    alt="Sapiens: A Brief History Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    History
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.8
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2019</span>
                                    <span className="text-[#009866] font-bold">$29.00</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    Sapiens: A Brief History
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Sarowar Hossain</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    Explores how biology and history have defined humankind and shaped our modern society.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="6"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-[#0077BC] hover:bg-[#006097] text-white shadow-md hover:shadow-[#0077BC]/30"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg> Add to Shelf
                                </button>
                            </div>
                        </article>

                        {/* <!-- Book Card 7: Design Patterns --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container --> */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-7.svg"
                                    alt="Design Patterns Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    Tech
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.8
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2020</span>
                                    <span className="text-[#009866] font-bold">$49.99</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    Design Patterns
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Mohim Khan</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    Elements of reusable object-oriented software and architectural pattern design.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="7"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-[#0077BC] hover:bg-[#006097] text-white shadow-md hover:shadow-[#0077BC]/30"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg> Add to Shelf
                                </button>
                            </div>
                        </article>

                        {/* <!-- Book Card 8: Refactoring --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container --> */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-8.svg"
                                    alt="Refactoring Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    Tech
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.7
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2021</span>
                                    <span className="text-[#009866] font-bold">$44.95</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    Refactoring
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Sumit Saha</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    Improving the design of existing code through proven step-by-step transformation techniques.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="8"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-[#0077BC] hover:bg-[#006097] text-white shadow-md hover:shadow-[#0077BC]/30"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg> Add to Shelf
                                </button>
                            </div>
                        </article>

                        {/* <!-- Book Card 9: Introduction to Algorithms --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container --> */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-9.svg"
                                    alt="Introduction to Algorithms Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    Tech
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.9
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2022</span>
                                    <span className="text-[#009866] font-bold">$65.00</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    Introduction to Algorithms
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Saad Hasan</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    The quintessential reference on modern algorithms, data structures, and computational complexity.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="9"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-[#0077BC] hover:bg-[#006097] text-white shadow-md hover:shadow-[#0077BC]/30"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg> Add to Shelf
                                </button>
                            </div>
                        </article>

                        {/* <!-- Book Card 10: System Design Interview --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container --> */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-10.svg"
                                    alt="System Design Interview Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    Tech
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.8
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2023</span>
                                    <span className="text-[#009866] font-bold">$38.00</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    System Design Interview
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Akash Ahmed</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    An insider guide to tackling large-scale distributed system architecture problems.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="10"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-[#0077BC] hover:bg-[#006097] text-white shadow-md hover:shadow-[#0077BC]/30"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg> Add to Shelf
                                </button>
                            </div>
                        </article>

                        {/* <!-- Book Card 11: Designing Data-Intensive Apps --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container --> */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-11.svg"
                                    alt="Designing Data-Intensive Apps Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    Tech
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.9
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2023</span>
                                    <span className="text-[#009866] font-bold">$45.99</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    Designing Data-Intensive Apps
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Rafe Uddaraj</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    The big ideas behind reliable, scalable, and maintainable data storage systems.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="11"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-[#0077BC] hover:bg-[#006097] text-white shadow-md hover:shadow-[#0077BC]/30"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg> Add to Shelf
                                </button>
                            </div>
                        </article>

                        {/* <!-- Book Card 12: JavaScript: The Good Parts --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container --> */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-12.svg"
                                    alt="JavaScript: The Good Parts Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    Tech
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.4
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2018</span>
                                    <span className="text-[#009866] font-bold">$22.50</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    JavaScript: The Good Parts
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Md Salahuddin</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    Unearthing the elegant, lightweight, and expressive core of the web language.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="12"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-[#0077BC] hover:bg-[#006097] text-white shadow-md hover:shadow-[#0077BC]/30"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg> Add to Shelf
                                </button>
                            </div>
                        </article>

                        {/* <!-- Book Card 13: You Don't Know JS Yet --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container -->/ */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-13.svg"
                                    alt="You Don't Know JS Yet Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    Tech
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.7
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2021</span>
                                    <span className="text-[#009866] font-bold">$29.99</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    You Don't Know JS Yet
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Sarowar Hossain</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    Deep dive into the core mechanisms of JavaScript syntax, scopes, and closures.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="13"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-[#0077BC] hover:bg-[#006097] text-white shadow-md hover:shadow-[#0077BC]/30"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg> Add to Shelf
                                </button>
                            </div>
                        </article>

                        {/* <!-- Book Card 14: Clean Architecture --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container --> */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-14.svg"
                                    alt="Clean Architecture Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    Tech
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.6
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2022</span>
                                    <span className="text-[#009866] font-bold">$36.00</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    Clean Architecture
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Mohim Khan</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    A craftsman guide to software structure, boundaries, and enterprise domain design.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="14"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-[#0077BC] hover:bg-[#006097] text-white shadow-md hover:shadow-[#0077BC]/30"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg> Add to Shelf
                                </button>
                            </div>
                        </article>

                        {/* <!-- Book Card 15: The Mythical Man-Month --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container --> */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-15.svg"
                                    alt="The Mythical Man-Month Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    Tech
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.5
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2019</span>
                                    <span className="text-[#009866] font-bold">$32.00</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    The Mythical Man-Month
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Sumit Saha</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    Essays on software engineering management, team coordination, and project complexity.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="15"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-[#0077BC] hover:bg-[#006097] text-white shadow-md hover:shadow-[#0077BC]/30"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg> Add to Shelf
                                </button>
                            </div>
                        </article>

                        {/* <!-- Book Card 16: The Phoenix Project --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container --> */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-16.svg"
                                    alt="The Phoenix Project Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    Tech
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.7
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2021</span>
                                    <span className="text-[#009866] font-bold">$25.99</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    The Phoenix Project
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Saad Hasan</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    A novel about IT, DevOps, and helping your business win in a fast-paced market.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="16"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-[#0077BC] hover:bg-[#006097] text-white shadow-md hover:shadow-[#0077BC]/30"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg> Add to Shelf
                                </button>
                            </div>
                        </article>

                        {/* <!-- Book Card 17: Site Reliability Engineering --> */}
                        <article className="group bg-[#111111] rounded-xl border border-neutral-800/80 hover:border-[#0077BC] transition-all duration-300 flex flex-col overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#0077BC]/10 hover:-translate-y-1">
                            {/* <!-- Book Cover Container --> */}
                            <div className="relative bg-neutral-900 h-64 overflow-hidden flex items-center justify-center p-3">
                                <img
                                    src="assets/images/books/book-17.svg"
                                    alt="Site Reliability Engineering Book Cover"
                                    className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition-transform duration-300"
                                    loading="lazy"
                                />
                                <span className="absolute top-3 left-3 px-2.5 py-1 bg-black/80 backdrop-blur text-white text-xs font-mono-code font-bold rounded border border-neutral-700">
                                    Tech
                                </span>
                                <span className="absolute top-3 right-3 px-2 py-1 bg-amber-500/90 text-black text-xs font-bold rounded flex items-center gap-1">
                                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                                    4.8
                                </span>
                            </div>

                            {/* <!-- Content Details --> */}
                            <div className="p-5 flex-1 flex flex-col">
                                <div className="flex items-center justify-between gap-2 text-xs text-neutral-400 font-mono-code mb-1.5">
                                    <span>Year: 2020</span>
                                    <span className="text-[#009866] font-bold">$42.00</span>
                                </div>

                                <h3 className="font-display text-lg text-white group-hover:text-[#0077BC] transition-colors line-clamp-1 leading-snug mb-1">
                                    Site Reliability Engineering
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mb-3">
                                    By <span className="text-neutral-200">Akash Ahmed</span>
                                </p>

                                <p className="text-xs text-neutral-400/90 line-clamp-2 mb-4 leading-relaxed flex-1">
                                    How Google runs scalable, reliable, and fault-tolerant production systems.
                                </p>

                                {/* <!-- Action Button --> */}
                                <button
                                    data-book-id="17"
                                    className="btn-toggle-reading-list w-full py-3 px-4 rounded-xl font-mono-code font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-h-[44px] bg-[#0077BC] hover:bg-[#006097] text-white shadow-md hover:shadow-[#0077BC]/30"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg> Add to Shelf
                                </button>
                            </div>
                        </article>


                    </div>

                </section>

            </div>
        </main>
    );
}

export default Main;    