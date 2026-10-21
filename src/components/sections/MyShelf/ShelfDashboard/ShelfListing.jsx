import { useShelf } from '../../../../hooks/useShelf';
import ShelfBookCard from './ShelfBookCard';
import ShelfListingHeader from './ShelfListingHeader';

function ShelfListing() {
    const { shelfedBooks, updateProgress } = useShelf();
    console.log(shelfedBooks);
    return (
        <section>
            <ShelfListingHeader />

            <div id="reading-list-grid" className="flex flex-col gap-4">

                {
                    shelfedBooks.map(shelfedBook => <ShelfBookCard updateProgress={updateProgress} shelfedBook={shelfedBook} key={shelfedBook.id} />)
                }

            </div>
        </section>
    );
}

export default ShelfListing;