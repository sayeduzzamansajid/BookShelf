import { useBooks } from "../../../hooks/useBooks";
import { useShelf } from "../../../hooks/useShelf";

function HeroContent({ onPageToggle }) {
    
    const { shelfedBooks,loading } = useShelf();
    const {allBooks} =useBooks()
    if (loading) {
        return <div>Loading</div>;
    }
    return (
        <>
            {/* <!-- Live Indicator Badge --> */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#009866]/10 border border-[#009866]/30 text-[#009866] text-xs font-mono-code font-bold rounded-full mb-5 uppercase tracking-wider shadow-sm">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#009866] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#009866]"></span>
                </span>
                <span>Batch 5 Curated Reading Platform</span>
            </div>

            {/* <!-- Hero Headline --> */}
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight uppercase leading-[1.08] mb-4">
                Master The Craft. <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-[#0077BC] via-[#38BDF8] to-[#009866]">
                    One Page
                </span> At A Time.
            </h1>

            {/* <!-- Value Subtext --> */}
            <p className="text-neutral-300 text-sm sm:text-base lg:text-lg max-w-xl leading-relaxed mb-6 sm:mb-8 font-normal">
                Explore {allBooks.length} handpicked engineering classics, productivity breakthroughs, and timeless literature. Track reading progress in real time, filter by genre, and elevate your personal bookshelf.
            </p>

            {/* <!-- Primary & Secondary CTA Buttons --> */}
            <div 
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mb-8 sm:mb-10">
                <button
                onClick={() => {
                  onPageToggle('home');
                  setTimeout(() => {
                    document.getElementById('books-catalog')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                    className="px-6 py-3.5 bg-[#0077BC] hover:bg-[#006097] text-white font-mono-code font-bold rounded-xl text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-lg shadow-[#0077BC]/30 hover:shadow-[#0077BC]/50 hover:-translate-y-0.5 transition-all min-h-12"
                >
                    <span>Explore {allBooks.length} Books</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                </button>

                <a
                    onClick={() => onPageToggle('shelf')}
                    className="px-6 py-3.5 bg-neutral-900/90 hover:bg-neutral-800 text-neutral-200 hover:text-white font-mono-code font-bold rounded-xl text-xs sm:text-sm uppercase tracking-wider border border-neutral-700 flex items-center justify-center gap-2.5 hover:-translate-y-0.5 transition-all min-h-12"
                >
                    <svg className="w-4 h-4 text-[#009866]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" /></svg>
                    <span>My Reading Shelf</span>
                    <span className="reading-list-count px-2 py-0.5 text-xs font-mono-code font-bold bg-[#009866] text-white rounded-full">
                        {shelfedBooks.length}
                    </span>
                </a>
            </div>
        </>
    );
}

export default HeroContent;