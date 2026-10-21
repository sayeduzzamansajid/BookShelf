import ShelfBookCard from './ShelfBookCard';
import ShelfListingHeader from './ShelfListingHeader';

function ShelfListing() {
    const shelfedBooks =
        [
            {
                id: 1,
                bookId: 1,
                progress: 75,
                addedAt: "2026-10-20 05:29:23",
                book: {
                    id: 1,
                    title: "Clean Code",
                    author: "Sumit Saha",
                    genre: "Tech",
                    rating: 4.8,
                    publishedYear: 2024,
                    description: "A practical guide to writing clean, readable, and maintainable code.",
                    coverImage: "assets/images/books/book-1.svg",
                    price: "$24.99",
                },
            },
            {
                id: 2,
                bookId: 2,
                progress: 100,
                addedAt: "2026-10-19 08:15:42",
                book: {
                    id: 2,
                    title: "Atomic Habits",
                    author: "Saad Hasan",
                    genre: "Productivity",
                    rating: 4.9,
                    publishedYear: 2023,
                    description: "A guide to building good habits, breaking bad ones, and making small improvements every day.",
                    coverImage: "assets/images/books/book-2.svg",
                    price: "$19.99",
                },
            },
            {
                id: 3,
                bookId: 3,
                progress: 50,
                addedAt: "2026-10-18 11:45:10",
                book: {
                    id: 3,
                    title: "The Pragmatic Programmer",
                    author: "Akash Ahmed",
                    genre: "Tech",
                    rating: 4.7,
                    publishedYear: 2022,
                    description: "A collection of practical techniques and principles for becoming a better software developer.",
                    coverImage: "assets/images/books/book-3.svg",
                    price: "$29.99",
                },
            },
            {
                id: 4,
                bookId: 4,
                progress: 0,
                addedAt: "2026-10-17 14:20:35",
                book: {
                    id: 4,
                    title: "Dune",
                    author: "Rafe Uddaraj",
                    genre: "Sci-Fi",
                    rating: 4.6,
                    publishedYear: 2021,
                    description: "An epic science fiction adventure exploring power, politics, survival, and destiny on a desert planet.",
                    coverImage: "assets/images/books/book-4.svg",
                    price: "$17.99",
                },
            },
        ];
    return (
        <section>
            <ShelfListingHeader />

            <div id="reading-list-grid" className="flex flex-col gap-4">

                {
                    shelfedBooks.map(shelfedBook => <ShelfBookCard shelfedBook={shelfedBook} key={shelfedBook.id} />)
                }

            </div>
        </section>
    );
}

export default ShelfListing;