import { useShelf } from '../../../../hooks/useShelf';
import ErrorMessage from '../../../common/ErrorMessage';
import Loading from '../../../common/Loading';
import NotFound from '../../../common/NotFound';
import ShelfListing from './ShelfListing';
import ShelfSummary from './ShelfSummary';

function ShelfDashboard({onPageToggle}) {
    const {loading,error,shelfedBooks,refetch}=useShelf();
    return (
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full">
            {loading ? (
                <Loading message="Loading your shelf" />
            ) : error ? (
                <ErrorMessage onRetry={refetch} />
            ) : shelfedBooks.length === 0 ? (
                <NotFound
                    variant="search"
                    title="Your shelf is empty"
                    message="Add books from the catalog to start tracking your reading."
                    onBack={() => onPageToggle('home')}
                />
            ) : (
                <>
                    <ShelfSummary  />
                    <ShelfListing  />
                </>
            )}
        </main>
    );
}

export default ShelfDashboard;