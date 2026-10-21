import BookCard from './BookCard';

function BookGrid({ sortedBooks }) {
    // console.log(sortedBooks);
    
    return (
        <div id="books-grid" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
            {
                sortedBooks.map(book => <BookCard key={book.id} book={book} />)
            }
        </div>
    );
}

export default BookGrid;