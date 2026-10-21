import {useState} from 'react';
import { useShelf } from '../../../hooks/useShelf';
import { useBooks } from '../../../hooks/useBooks';

function SpotlightBookcard() {
    const { spotlightBook } = useBooks();

    const {
        toggleShelf,
        isBookInShelf,
    } = useShelf();

    const [isUpdating, setIsUpdating] = useState(false);

    console.log("spotlightbook ", spotlightBook);
    // const isOnShelf = false;
    const isOnShelf = isBookInShelf(spotlightBook.id);

    const handleToggleShelf = async () => {

        setIsUpdating(true);

        try {
            await toggleShelf(spotlightBook);
        } catch (error) {
            console.error("Shelf update failed:", error);
        } finally {
            setIsUpdating(false);
        }
    };


    return (
        <>{/* <!-- Spotlight Header --> */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-neutral-800">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#009866]"></span>
                    <span className="font-mono-code text-xs uppercase font-bold text-[#009866] tracking-wider">Spotlight Pick</span>
                </div>
                <span className="font-mono-code text-xs text-neutral-400 font-semibold">Book #{spotlightBook.id}</span>
            </div>

            {/* <!-- Book Spotlight Content (Clean Code) --> */}
            <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">

                {/* <!-- Book Cover Preview --> */}
                <div className="w-32 sm:w-36 h-48 sm:h-52 bg-neutral-900 rounded-xl overflow-hidden shrink-0 shadow-lg border border-neutral-800 relative group/cover">
                    <img
                        src={spotlightBook.coverImage}
                        alt="Clean Code Cover"
                        className="w-full h-full object-contain"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 bg-black/80 backdrop-blur text-white text-[10px] font-mono-code font-bold rounded">
                        {spotlightBook.genre}
                    </span>
                </div>

                {/* <!-- Book Details --> */}
                <div className="flex-1 flex flex-col justify-between text-center sm:text-left h-full">
                    <div>
                        <div className="flex items-center justify-center sm:justify-start gap-2 mb-1.5">
                            <span className="text-amber-400 text-xs font-bold font-mono-code flex items-center gap-1">
                                ★ {spotlightBook.rating}
                            </span>
                            <span className="text-neutral-500 text-xs font-mono-code">• {spotlightBook.publishedYear} Edition</span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl text-white tracking-tight uppercase leading-snug mb-1">
                            {spotlightBook.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-neutral-300 font-medium mb-2">
                            By <span className="text-white font-semibold">{spotlightBook.author}</span>
                        </p>

                        <p className="text-xs text-neutral-400 line-clamp-3 leading-relaxed mb-4">
                           {spotlightBook.description}
                        </p>
                    </div>

                    {/* <!-- Price & Action Button --> */}
                    <div className="pt-2 border-t border-neutral-800/80 flex items-center justify-between gap-3">
                        <span className="font-mono-code font-bold text-base text-[#009866]">$34.99</span>
                        <button
                            onClick={handleToggleShelf}
                            disabled={isUpdating}
                            id="hero-featured-btn"
                            data-book-id="1"
                            className={`px-4 py-2.5 border rounded-lg text-xs font-mono-code font-bold uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 shadow-md cursor-pointer min-h-10 
                                        ${isOnShelf
                                    ? 'bg-neutral-800 hover:bg-[#DC2626] text-white border-neutral-700 hover:border-red-600'
                                    : 'bg-[#0077BC] hover:bg-[#006097] text-white border-[#0077BC]'
                                }`}
                        >
                            <svg
                                className="w-3.5 h-3.5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                />
                            </svg>
                            <span> {isOnShelf ? "Remove from Shelf" : "Add to Shelf"} </span>
                        </button>
                    </div>

                </div>

            </div>
        </>
    );
}

export default SpotlightBookcard;