import { useBooks } from '../../../hooks/useBooks';
import ErrorMessage from '../../common/ErrorMessage';
import Loading from '../../common/Loading';
import NotFound from '../../common/NotFound';
import BookFilterHeader from './BookFilters/BookFilterHeader';
import BookFilterSidebar from './BookFilters/BookFilterSidebar';
import GenreFilter from './BookFilters/Filter/GenreFilter';
import RatingFilter from './BookFilters/Filter/RatingFilter';
import MobileGenreChip from './BookFilters/MobileGenreChip';
import BookListing from './BookListing/BookListing';

function BookCatalog() {
    const { genres, loading, error, allBooks, selectedGenre, selectedRating } = useBooks();

    return (
        <>
            <main id="books-catalog" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full scroll-mt-20">

                {/* <!-- Mobile Quick Filter Chips & Drawer Toggle (Visible only on < lg screens) --> */}
                <MobileGenreChip genres={genres} />

                <div className="flex flex-col lg:flex-row gap-8 items-start">

                    {/* <!-- Sidebar Filters Section (Hidden on mobile by default to avoid pushing catalog down, toggleable) --> */}
                    <BookFilterSidebar>
                        <aside id="sidebar-filters" className="hidden lg:block w-full lg:w-72 bg-[#111111] border border-neutral-800 rounded-2xl p-6 shadow-xl shrink-0 lg:sticky lg:top-28 transition-all">
                            <BookFilterHeader />
                            {/* <!-- Filter by Category / Genre (All 8 Categories) --> */}
                            <GenreFilter genres={genres} />

                            {/* <!-- Filter by Rating --> */}
                            <RatingFilter />

                            {/* <!-- Helper Note --> */}
                            <div className="p-4 bg-neutral-900/60 rounded-xl border border-neutral-800/80 text-[11px] text-neutral-400 leading-relaxed font-mono-code">
                                <span className="text-[#009866] font-bold">PRO TIP:</span> Click "Add to Shelf" to organize your reading backlog.
                            </div>

                        </aside>
                    </BookFilterSidebar>

                    {/* Loading State */}
                    {loading && (
                        <Loading message={`loading your ${selectedGenre} Books Rated ${selectedRating}`} />
                    )}

                    {/* Error State */}
                    {!loading && error && (
                        <ErrorMessage title="Something went wrong" message={error.message} />
                    )}

                    {/* Empty State */}
                    {!loading && !error && allBooks.length === 0 && (
                        <NotFound />
                    )}
                    {/* <!-- Main Book Catalog Area --> */}
                    {!loading && !error && allBooks.length > 0 && (
                        <BookListing />
                    )}

                </div>
            </main>

        </>
    );
}

export default BookCatalog;