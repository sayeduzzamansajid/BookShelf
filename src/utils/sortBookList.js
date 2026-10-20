
export default function sortBooksList(books, sortBy) {
    const sortedBooks = [...books];
    if (sortBy === 'newest') return sortedBooks.sort((a, b) => b.publishedYear - a.publishedYear);
    if (sortBy === 'oldest') return sortedBooks.sort((a, b) => a.publishedYear - b.publishedYear);
    if (sortBy === 'rating') return sortedBooks.sort((a, b) => b.rating - a.rating);
    return sortedBooks;
}
