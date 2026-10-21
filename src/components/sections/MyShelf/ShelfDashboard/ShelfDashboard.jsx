import ShelfListing from './ShelfListing';
import ShelfSummary from './ShelfSummary';

function ShelfDashboard() {
    return (
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full">

            {/* <!-- Reading Summary Section (Requirement: Total Books, Currently Reading, Completed) --> */}
            <ShelfSummary />

            {/* <!-- Shelf Items Section --> */}
            <ShelfListing />
            

        </main>
    );
}

export default ShelfDashboard;