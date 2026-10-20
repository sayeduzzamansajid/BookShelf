import { useEffect } from 'react';
import { useBooks } from '../../../../hooks/useBooks';
import sortBooksList from "../../../../utils/sortBookList";
import BookGrid from "./BookGrid";
import BookListHeader from "./BookListHeader";


function BookListing() {

    const { allBooks, setSortedBooks, sortedBooks, sortby, setSortby } = useBooks();

    //handlers 
    const handleSortBooks = (e) => {
        const sortby = e.target.value;
        // console.log(sortby);
        setSortby(sortby);
    }

    //effects for sort functionality 
    useEffect(() => {
        console.log(allBooks);
        setSortedBooks(sortBooksList(allBooks, sortby));
    }, [allBooks, sortby, setSortedBooks]);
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