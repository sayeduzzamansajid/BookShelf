import { useCallback, useEffect, useState, useMemo } from 'react';
import { addToReadingList, getReadingList, removeFromReadingList, updateReadingProgress } from '../api/apis';
import { ShelfContext } from '../context/ShelfContext';
import { showToast } from '../components/common/ToastContainer';


function computeSummary(items) {
    const total = items.length;
    const reading = items.filter(i => i.progress > 0 && i.progress < 100).length;
    const completed = items.filter(i => i.progress === 100).length;
    return { totalBooks: total, currentlyReading: reading, completedBooks: completed };
}


export function ShelfProvider({ children }) {
    const [shelfedBooks, setShelfedBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch initial shelf items
    const fetchBookShelf = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getReadingList();
            setShelfedBooks(data.data || []);
        } catch (err) {
            setError(err.message || 'Failed to load reading shelf');
        } finally {
            setLoading(false);
        }
    }, []);

    //Effect for shelfed Book fetching
    useEffect(() => {
        const initFetch = async () => {
            await fetchBookShelf();
        }
        initFetch();
    }, [fetchBookShelf]);

    // Fast book presence lookup
    // const shelfBookIds = useMemo(() => new Set(shelfItems.map(i => i.bookId)), [shelfItems]);

    // const isBookInShelf = useCallback((bookId) => {
    //     return shelfBookIds.has(bookId);
    // }, [shelfBookIds]);

    // Compute metrics
    const summary = useMemo(() => computeSummary(shelfedBooks), [shelfedBooks]);
    const shelfBookCount = shelfedBooks.length;




    //book is in shelf or not 
    const isBookInShelf = useCallback((bookId) => {
        return shelfedBooks.some(item => item.bookId === bookId);
    }, [shelfedBooks]);



    // Toggle book in shelf (Add or Remove)

    const toggleShelf = useCallback(async (book) => {

        const existingItem = shelfedBooks.find(
            item => item.bookId === book.id
        );

        if (existingItem) {
            try {
                // Remove book from shelf
                await removeFromReadingList(existingItem.id);
                showToast(`"${book.title}" removed from your shelf.`, 'info');
                // showToast(`"${book.title}" removed from your shelf.`, 'info');
                setShelfedBooks(prev =>
                    prev.filter(item => item.id !== existingItem.id)
                );
            } catch {
                // Rollback on error
                setShelfedBooks(prev => [...prev, existingItem]);
               showToast('Failed to remove book from shelf.', 'error');
            }
        } else {
            try {// Add book to shelf
                await addToReadingList(book.id);

                // Refresh shelf to get complete book data
                await fetchBookShelf();
                showToast(`"${book.title}" added to your shelf!`, 'success');

            } catch (err) {
                 showToast('Failed to add book to shelf.', 'error');
            }

        }

    }, [shelfedBooks, fetchBookShelf]);




    // Update reading progress (0, 25, 50, 75, 100)
    const updateProgress = useCallback(async (readingId, progress) => {
        const originalItems = shelfedBooks;
        setShelfedBooks(prev =>
            prev.map(item => item.id === readingId ? { ...item, progress } : item)
        );
        try {
            await updateReadingProgress(readingId, progress);
            showToast(`Reading progress updated to ${progress}%!`, 'success');
        } catch {
            setShelfedBooks(originalItems);
            showToast('Failed to update progress.', 'error');
        }
    }, [shelfedBooks]);


    // Remove from shelf page directly by readingId
    const removeFromShelf = useCallback(async (readingId) => {
        const item = shelfedBooks.find(i => i.id === readingId);
        const originalItems = shelfedBooks;
        setShelfedBooks(prev => prev.filter(i => i.id !== readingId));
        try {
            await removeFromReadingList(readingId);
           showToast(item ? `"${item.book.title}" removed from your shelf.` : 'Book removed from shelf.', 'info');
        } catch {
            setShelfedBooks(originalItems);
            showToast('Failed to remove book from shelf.', 'error');
        }
    }, [shelfedBooks]);

    const value = {
        shelfedBooks,
        shelfBookCount,
        loading,
        error,
        isBookInShelf,
        updateProgress,
        toggleShelf,
        removeFromShelf,
        summary,
        refetch: fetchBookShelf,

    };

    return (
        <ShelfContext.Provider value={value}>
            {children}
        </ShelfContext.Provider>
    );
}