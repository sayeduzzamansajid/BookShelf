import { useCallback, useEffect, useState } from 'react';
import { ShelfContext } from '../context/ShelfContext';
import { getReadingList,updateReadingProgress } from '../api/apis';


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
    // const summary = useMemo(() => computeSummary(shelfItems), [shelfItems]);
    // const shelfCount = shelfItems.length;

    // Toggle book in shelf (Add or Remove)
    // const toggleShelf = useCallback(async (book) => {
    //     const existingItem = shelfItems.find(i => i.bookId === book.id);
    //     if (existingItem) {
    //         // Optimistically remove from state
    //         setShelfItems(prev => prev.filter(i => i.id !== existingItem.id));
    //         try {
    //             await removeFromReadingList(existingItem.id);
    //             console.log(`"${book.title}" removed from your shelf.`, 'info');
    //         } catch {
    //             // Rollback on error
    //             setShelfItems(prev => [...prev, existingItem]);
    //             console.log('Failed to remove book from shelf.', 'error');
    //         }
    //     } else {
    //         try {
    //             await addToReadingList(book.id);
    //             // Refresh to get full populated book record
    //             await fetchBookShelf();
    //             console.log(`"${book.title}" added to your shelf!`, 'success');
    //         } catch {
    //             console.log('Failed to add book to shelf.', 'error');
    //         }
    //     }
    // }, [shelfItems, fetchBookShelf]);

    // Update reading progress (0, 25, 50, 75, 100)
    const updateProgress = useCallback(async (readingId, progress) => {
        const originalItems = shelfedBooks;
        setShelfedBooks(prev =>
            prev.map(item => item.id === readingId ? { ...item, progress } : item)
        );
        try {
            await updateReadingProgress(readingId, progress);
            console.log(`Reading progress updated to ${progress}%!`, 'success');
        } catch {
            setShelfedBooks(originalItems);
            console.log('Failed to update progress.', 'error');
        }
    }, [shelfedBooks]);

    // Remove from shelf page directly by readingId
    // const removeFromShelf = useCallback(async (readingId) => {
    //     const item = shelfItems.find(i => i.id === readingId);
    //     const originalItems = shelfItems;
    //     setShelfItems(prev => prev.filter(i => i.id !== readingId));
    //     try {
    //         await removeFromReadingList(readingId);
    //         console.log(item ? `"${item.book.title}" removed from your shelf.` : 'Book removed from shelf.', 'info');
    //     } catch {
    //         setShelfItems(originalItems);
    //         console.log('Failed to remove book from shelf.', 'error');
    //     }
    // }, [shelfItems]);

    const value = {
        shelfedBooks,
        loading,
        error,
        updateProgress,

    };

    return (
        <ShelfContext.Provider value={value}>
            {children}
        </ShelfContext.Provider>
    );
}