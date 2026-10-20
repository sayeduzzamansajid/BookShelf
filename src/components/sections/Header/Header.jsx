import Logo from "./Logo";
import SearchBar from "./SearchBar";
import ShelfCounter from "./ShelfCounter";

function Header({ onPageToggle }) {
    return (
        <header className="sticky top-0 z-40 bg-[#111111]/95 backdrop-blur-md border-b border-neutral-800 transition-all">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">

                    {/* <!-- Logo & Brand Identity --> */}
                    <button onClick={() => onPageToggle("home")}>
                        <Logo />
                    </button>

                    {/* <!-- Desktop Search Bar with Debounce --> */}
                    <SearchBar />

                    {/* <!-- Navigation Links & Shelf Counter --> */}
                    
                    <ShelfCounter onPageToggle={onPageToggle} />

                </div>

                {/* <!-- Mobile Search Bar (Full-width on mobile with clear button) --> */}
                <div className="md:hidden pb-3 pt-1">
                    <div className="relative w-full">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-neutral-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <circle cx="11" cy="11" r="8" strokeWidth="2.5" />
                                <path d="m21 21-4.3-4.3" strokeWidth="2.5" strokeLinecap="round" />
                            </svg>
                        </div>
                        <input
                            type="text"
                            id="mobile-search-input"
                            placeholder="Search 50 books by title, author, genre..."
                            className="w-full pl-10 pr-9 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-base text-white placeholder-neutral-500 focus:outline-none focus:border-[#0077BC]"
                        />
                        <button

                            id="btn-clear-mobile-search"
                            className="hidden absolute inset-y-0 right-0 pr-3 flex items-center text-neutral-400 hover:text-white"
                            type="button"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;