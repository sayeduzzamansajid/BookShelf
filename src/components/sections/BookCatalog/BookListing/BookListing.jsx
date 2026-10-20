import { useBooks } from '../../../../hooks/useBooks';
import BookGrid from "./BookGrid";
import BookListHeader from "./BookListHeader";


function BookListing() {

    const { sortedBooks, setSortby } = useBooks();

    //handlers 
    const handleSortBooks = (e) => {
        const sortby = e.target.value;
        console.log(sortby);
        setSortby(sortby);
    }
    return (
        <section className="flex-1 w-full">

            {/* <!-- Controls Header (Total Count & Sorting Dropdown) --> */}
            <BookListHeader onSort={handleSortBooks} />

            {/* <!-- Book Cards Grid --> */}
            <BookGrid sortedBooks={sortedBooks} />


        </section>
    );
}

export default BookListing;